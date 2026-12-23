// test/english-reading.test.js — 英文閱讀測驗：檢查工具、判分、出題順序、紀錄、錯題入庫（純函式，不開瀏覽器）。用法：node test/english-reading.test.js
'use strict';
const path = require('path'), fs = require('fs');
const root = path.resolve(__dirname, '..');
const ER = require(path.join(root, 'english-reading', 'reading-core.js'));
const CK = require(path.join(root, 'english-reading', 'check.js'));
const MKc = require(path.join(root, 'kids-mistakes.js'))._core;
const SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };
const clone = x => JSON.parse(JSON.stringify(x));

// 1. 檢查工具：樣本 10 篇全過；每一級篇數
const r = CK.run([]);
ok(r.errors.length === 0, 'check.js: samples pass (' + r.errors.join(' / ') + ')');
const S0 = CK.loadFile(path.join(root, 'english-reading', 'data', 's0.js'));
ok(S0.length === 10 && [1, 2, 3].map(lv => S0.filter(a => a.lv === lv).length).join() === '4,3,3', 'samples: 易 4、中 3、難 3');
// 檔案 UTF-8 無 BOM
fs.readdirSync(path.join(root, 'english-reading')).concat(fs.readdirSync(path.join(root, 'english-reading', 'data')).map(f => 'data/' + f)).filter(f => /\.(js|html|css|md)$/.test(f)).forEach(f => ok(fs.readFileSync(path.join(root, 'english-reading', f))[0] !== 0xef, 'no BOM: ' + f));

// 2. 檢查工具會擋：每一種錯都要抓得到
const base = S0.find(a => a.id === 'e001');
const bad = (label, mut, want, own) => { const a = clone(base); mut(a); const e = CK.checkArt(a, own || 's0').E.join(' | '); ok(want.test(e), 'check catches ' + label + ' → ' + (e || '（沒抓到）')); };
bad('word count', a => { a.body = [['Ben is in the classroom.']]; a.qs.forEach(q => { q.ev = ['Ben is in the classroom.']; }); }, /字數/);
// 字數 2026-12-22（L-025）加長一倍；padTo＝在文章後面補一段同一句到 ≥ n 字；fitTo＝整篇換成那一段（只看字數，不管內容）→ 不靠樣本現在多長
const FILL = 'We like to read books in the school library after lunch.';
const padTo = (a, n) => { const k = Math.max(0, Math.ceil((n - ER.wordCount(a)) / ER.wordsOf(FILL))); if (k) a.body.push(Array(k).fill(FILL)); return a; };
const fitTo = (a, n) => { a.body = []; return padTo(a, n); };
const wcErr = (a, own) => CK.checkArt(a, own).E.filter(e => /字數/.test(e)).join(' | ');
ok([1, 2, 3].map(lv => ER.LV[lv].min + '-' + ER.LV[lv].max).join() === '80-140,120-200,180-280' && ER.JT.map(t => t.min + '-' + t.max).join() === '200-320,280-440,320-480,360-560' && ER.LV[4].min === 200 && ER.LV[4].max === 560, 'limits: doubled (e 80～140、m 120～200、h 180～280；七上 200～320 … 八下 360～560)');
['e001', 'm001', 'h001'].forEach(id => { const a = S0.find(x => x.id === id), L = ER.LV[a.lv], want = new RegExp(L.name + '要 ' + L.min + '～' + L.max + ' 字');
  ok(want.test(wcErr(fitTo(clone(a), L.min - 12), 's0')) && !wcErr(fitTo(clone(a), (L.min + L.max) / 2), 's0') && want.test(wcErr(fitTo(clone(a), L.max + 1), 's0')), 'check word count ' + L.name + ' ' + L.min + '～' + L.max + ': short ✗ / middle ✓ / long ✗'); });
bad('off-list word', a => { a.body[0][0] = 'Ben is in the laboratory.'; }, /字表外/);
bad('> 3 off-list words', a => { a.gloss = { laboratory: '實驗室', microscope: '顯微鏡', scientist: '科學家', telescope: '望遠鏡' }; a.body[0] = ['Ben sees a laboratory, a microscope, a scientist, and a telescope.']; }, /最多 3 個/);
bad('answer index', a => { a.qs[0].a = 4; }, /正解/);
bad('duplicate options', a => { a.qs[0].opts[1] = a.qs[0].opts[0]; }, /選項不能重複/);
bad('three options', a => { a.qs[0].opts.pop(); }, /4 個選項/);
bad('missing why', a => { delete a.qs[1].why; }, /why/);
bad('english why', a => { a.qs[1].why = 'It is the eraser.'; }, /why/);
bad('evidence not found', a => { a.qs[0].ev = ['The eraser is in his bag.']; }, /ev/);
bad('ref without quoted pronoun', a => { a.qs[1].q = 'What is not there?'; }, /指代題/);
bad('too many of one kind', a => { a.qs.forEach(q => { q.k = 'detail'; }); }, /同一種題型/);
bad('no detail question', a => { a.qs[0].k = 'main'; }, /細節題/);
bad('long sentence', a => { a.body[0][0] = 'Ben is in the big and clean classroom with his good friends today.'; }, /句子太長/);
bad('two sentences in one string', a => { a.body[0][0] = 'Ben is in the classroom. He is happy.'; }, /只能放一句/);
bad('id out of author range', a => { a.id = 'e030'; }, /篇號/, 'a1');
bad('topic of another author', a => { a.id = 'e005'; a.topic = 'animal'; }, /不是作者 1 ?的主題/, 'a1');
ok(CK.similar([base, Object.assign(clone(base), { id: 'e005', title: 'Another Title' })]).some(x => /撞文/.test(x)), 'check catches copied article');
ok(CK.similar([base, Object.assign(clone(base), { id: 'e005' })]).some(x => /標題一樣/.test(x)), 'check catches same title');
ok(CK.mixErr('x', Array.from({ length: 12 }, () => Object.assign(clone(base), { qs: base.qs.map(q => Object.assign({}, q, { k: 'detail' })) }))).some(x => /題型配比/.test(x)), 'check catches kind mix');
// 難的字表到 A2 為止：B1 的字算表外
ok(Object.keys(CK.vocabOf(Object.assign(clone(S0.find(a => a.id === 'h001')), { gloss: {} }), 'They did an experiment.').unglossed).includes('experiment'), 'level 難 lexicon stops at A2 (experiment is off-list)');
ok(!Object.keys(CK.vocabOf(Object.assign(clone(S0.find(a => a.id === 'h001')), { gloss: {} }), 'They visited the museum yesterday.').unglossed).some(w => /museum|visit|yesterday/.test(w)), 'level 難 accepts 國中 2000 words (museum, visited)');

// 3. 判分
const it = (...xs) => xs.map(x => ({ done: true, right: !!x }));
ok(ER.grade(it(1, 1, 0)).pass && ER.grade(it(1, 1, 0)).pct === 67, 'grade: 2/3 pass');
ok(!ER.grade(it(1, 0, 0)).pass, 'grade: 1/3 fail');
ok(ER.grade(it(1, 1, 1, 0)).pass && !ER.grade(it(1, 1, 0, 0)).pass, 'grade: 4 題要對 3 題');
ok(!ER.grade([{ done: true, right: true }, { done: false, right: false }, { done: true, right: true }]).pass, 'grade: 沒答完不算');

// 4. 出題順序：易 → 中 → 難，同級照字數；完成才往下；沒過關不往下；全部完成＝null
const O = ER.order(S0);
ok(O.map(a => a.lv).join('') === '1111222333', 'order: 易 → 中 → 難');
// 順序凍結（2026-12-22，L-025）：e／m／h 照 FIXED 名單，不再照字數 → 文章加長一倍、p 仍對到同一批篇
ok(O.map(a => a.id).join() === ER.FIXED.filter(id => S0.some(a => a.id === id)).join(), 'order: frozen list');
const REAL = ['s0', 'a1', 'a2', 'a3', 'a4', 'a5'].flatMap(k => CK.loadFile(path.join(root, 'english-reading', 'data', k + '.js')));
ok(ER.FIXED.length === 200 && new Set(ER.FIXED).size === 200 && ER.order(REAL).map(a => a.id).join() === ER.FIXED.join(), 'order: all 200 e/m/h articles = FIXED, in order');
const LONG = REAL.map((a, i) => Object.assign(clone(a), { body: i % 3 ? a.body.concat(a.body) : a.body }));   // 有的加倍、有的不動 → 舊規則（照字數）會整個洗牌
ok(ER.order(LONG).map(a => a.id).join() === ER.FIXED.join(), 'order: unchanged after articles get longer');
ok([0, 1, 37, 80, 150, 199, 200].every(p => { const st = ER.syncIn(LONG, { p }) || { p }; return ER.upTo(LONG, st) === p && ER.order(LONG).slice(0, p).every(a => ER.isDone(st, a.id)) && ER.order(LONG).slice(0, p).map(a => a.id).join() === ER.FIXED.slice(0, p).join(); }), 'order: p = first p ids of FIXED (unchanged mapping)');
const NEW = Object.assign(clone(base), { id: 'e081', title: 'New One' });
ok(ER.order(REAL.concat(NEW)).map(a => a.id).indexOf('e081') === 80, 'order: an article not in FIXED goes after its level (e081 → after e, before m)');
let st = {}; const t0 = Date.UTC(2026, 10, 24, 2);   // 台北 11/24 上午 10 點
ok(ER.next(S0, st).id === O[0].id, 'next: first article');
let f = ER.finish(st, O[0], ER.grade(it(1, 0, 0)), t0); st = f.st;
ok(!f.pass && !f.fresh && ER.next(S0, st).id === O[0].id, 'next: failed round does not advance');
f = ER.finish(st, O[0], ER.grade(it(1, 1, 0)), t0 + 1000); st = f.st;
ok(f.pass && f.fresh && ER.next(S0, st).id === O[1].id && ER.todayCount(st, t0) === 1, 'next: pass advances, counts as today\'s fresh article');
f = ER.finish(st, O[0], ER.grade(it(1, 1, 1)), t0 + 2000); st = f.st;
ok(f.pass && !f.fresh && ER.todayCount(st, t0) === 1, 'norepeat: an article already passed is not counted again');
ok(ER.locked(st, O[0].id) && ER.canOpen(S0, st, O[0].id) === 'locked', 'lock: passed twice → locked');
ok(ER.canOpen(S0, st, O[1].id) === 'ok' && ER.canOpen(S0, st, O[5].id) === 'ahead', 'canOpen: next ok, later ones ahead');
ok(ER.todayCount(st, t0 + 864e5) === 0, 'todayCount: next day 0 (Taipei day)');
let all = {}; O.forEach((a, i) => { all = ER.finish(all, a, ER.grade(it(1, 1, 1, 1)), t0 + i).st; });
ok(ER.next(S0, all) === null && ER.doneCount(all, S0) === 10, 'next: all done → null');
ok(st.a[O[0].id].t === 3 && st.a[O[0].id].n === 2 && st.a[O[0].id].best === 100, 'finish: tries / passes / best');
// 4b. 跨裝置進度 p（照順序完成到第幾篇）：本機多 → p 跟上；別台的 p 多 → 補前 p 篇（完成 1 次、done＝1 不算今天）；本機 n、鎖不動
ok(ER.upTo(S0, {}) === 0 && ER.upTo(S0, st) === 1 && ER.upTo(S0, all) === 10, 'upTo: in-order prefix');
ok(ER.syncIn(S0, {}) === null && ER.syncIn(S0, { a: {}, ok: {}, p: 0 }) === null, 'syncIn: nothing to do → null');
const up1 = ER.syncIn(S0, st); ok(up1 && up1.p === 1 && ER.syncIn(S0, up1) === null && ER.finish(up1, O[1], ER.grade(it(1, 1, 1)), t0).st.p === 1, 'syncIn: local progress pushes p up; finish keeps p');
const far = ER.syncIn(S0, { a: { [O[0].id]: { t: 2, n: 2, done: t0 } }, ok: { x: 1 }, p: 3 });
ok(far && far.p === 3 && ER.next(S0, far).id === O[3].id && far.a[O[0].id].n === 2 && far.a[O[1].id].n === 1 && far.a[O[2].id].done === 1 && ER.todayCount(far, t0) === 1 && far.ok.x === 1 && !ER.locked(far, O[1].id), 'syncIn: remote p=3 fills first 3 (n≥1, not today, local lock kept)');
ok(ER.next(S0, ER.syncIn(S0, { p: 999 })) === null && ER.syncIn(S0, { p: 'x' }) === null && ER.syncIn(S0, { p: -3 }) === null, 'syncIn: p is clamped / junk ignored');

// 5. 每題答對次數（學過 2 次不算）
const s2 = {}; ok(ER.bumpOk(s2, 'e001:q1', true) === 0 && ER.bumpOk(s2, 'e001:q1', false) === 1 && ER.bumpOk(s2, 'e001:q1', true) === 1 && ER.bumpOk(s2, 'e001:q1', true) === 2 && s2.ok['e001:q1'] === 2, 'bumpOk: prev counts, caps at 2');

// 6. 錯題入庫：放 'gept' 那一本、u＝'r'；英檢頁 list('gept', e) 看不到；連對 3 次畢業；同步 normMk 留得住
const a1 = S0[0], q1 = a1.qs[0], id = ER.mkId(a1, q1);
ok(id === 'er:' + a1.id + ':q1' && ER.parseMk(id).a === a1.id && ER.parseMk(id).q === 'q1', 'mkId / parseMk');
ok(MKc.SUBJ.indexOf(ER.MK_SUBJ) >= 0, 'mistakes subject exists in kids-mistakes.js');
const book = {}; let now = t0;
ok(MKc.mark(book, id, false, ER.mkP(a1, q1), now) === 'added', 'mistake: wrong → added');
ok(MKc.liveList(book, 'r').length === 1 && MKc.liveList(book, 'e').length === 0, 'mistake: shows under u=r only (not in GEPT levels)');
ok(JSON.stringify(ER.mkP(a1, q1)).length <= 80, 'mistake p is small (' + JSON.stringify(ER.mkP(a1, q1)).length + ' chars)');
ok(MKc.mark(book, id, true, null, ++now) === 'counted' && MKc.mark(book, id, true, null, ++now) === 'counted' && MKc.mark(book, id, true, null, ++now) === 'graduated' && book[id].d === 1, 'mistake: 3 correct in a row → graduated (tombstone)');
const synced = SM.normMk({ gept: { [id]: { c: 0, w: 1, t: now, u: now, p: ER.mkP(a1, q1) } } });
ok(synced.gept && synced.gept[id] && synced.gept[id].p.u === 'r', 'sync: reading mistakes survive normMk (already in sync scope, no new field)');
// 為什麼不用 kids_done：同步只認得列好的區段，新區段會被丟掉（整合人要先改 syncmerge.js 才能用）
ok(!SM.normDone({ er: { e001: t0 } }).er, 'sync: kids_done.er would be dropped by normDone (so progress stays in kids_en_reading)');
// 跨裝置進度 p：pg v 群組 R 一格（合併取大），約 5 B；本機 a、ok 不上傳；回寫只補 p（本機大的不動）
const pgA = SM.pgFromLocal({ er: { p: 7, a: { e001: { n: 2, done: t0 } }, ok: { 'e001:q1': 2 } } }), pgB = SM.pgFromLocal({ er: { p: 12 } });
ok(pgA.v === 'R=08' && JSON.stringify(pgA).length <= 20 && !/e001/.test(JSON.stringify(pgA)), 'pg: only p goes up (R=08), ' + JSON.stringify(pgA).length + ' chars');
const pgM = SM.mergePg(pgA, pgB); ok(SM.pgApply(pgM, { er: { p: 3, a: { x: 1 } } }).er.p === 12 && SM.pgApply(pgM, { er: { p: 20 } }).er === undefined && SM.pgApply(SM.mergePg(pgA, {}), {}).er.p === 7, 'pg: merge keeps the larger p; apply only raises p');
ok(SM.normPg({ v: 'R=5l,Zz=00' }).v.indexOf('R=5l') === 0 && JSON.stringify(SM.pgApply({ v: 'R=5l' }, { er: 'junk' })) === '{"er":{"p":200}}', 'pg: R survives normPg (old devices keep it via generic v), junk local is replaced safely');
// 每日清單接點：dd 代碼只要是一個小寫字母就收（整合人在 kids-daily.js FIN 加 er 就好），dd 有上限 DD_MAX → 最壞情況不變
const dd = SM.ddAdd({}, 'dTEST', t0, 'b', true);
ok((SM.ddSum(dd)[SM.ddDay(t0)] || {}).b[0] === 1, 'dd accepts a new one-letter code (b) without changing syncmerge.js');

// 8. 國一 j 級（2026-12-03，G7_ENGLISH_SPEC §8-2）
const J0 = CK.loadFile(path.join(root, 'english-reading', 'data', 'j0.js')), jb = J0[0];
ok(J0.length === 1 && jb.id === 'j000' && jb.lv === 4 && ER.lvOf('j001') === 4 && ER.jTerm('j030').name === '七上' && ER.jTerm('j031').name === '七下' && ER.jTerm('e001') === null, 'j: sample j000, lvOf / jTerm');
ok(CK.checkArt(jb, 'j0').E.length === 0, 'j: sample passes (' + CK.checkArt(jb, 'j0').E.join(' / ') + ')');
// 缺 j1～j3：不算錯、列即將推出（只要 j0 在）
const jr = CK.run(['j1', 'j2', 'j3']);
ok(jr.errors.length === 0 && ['j1', 'j2', 'j3'].every(k => jr.info.some(x => x.indexOf('data/' + k + '.js 還沒有') === 0) || fs.existsSync(path.join(root, 'english-reading', 'data', k + '.js'))), 'j: missing j1～j3 → no error, info 即將推出');
ok(CK.run(['--final']).errors.length === 0, 'check --final still passes with j0 and without j1～j3');
const jbad = (label, mut, want) => { const a = clone(jb); mut(a); const e = CK.checkArt(a, 'j0').E.join(' | '); ok(want.test(e), 'j check catches ' + label + ' → ' + (e || '（沒抓到）')); };
ok(/國一七上要 200～320/.test(wcErr(fitTo(clone(jb), 188), 'j0')) && !wcErr(fitTo(clone(jb), 260), 'j0') && /國一七上要 200～320/.test(wcErr(fitTo(clone(jb), 321), 'j0')), 'j check: 七上 needs 200～320 words');
ok(/國一七下要 280～440/.test(wcErr(fitTo(Object.assign(clone(jb), { id: 'j040' }), 268), 'j2')) && !wcErr(fitTo(Object.assign(clone(jb), { id: 'j040' }), 360), 'j2') && /國一七下要 280～440/.test(wcErr(fitTo(Object.assign(clone(jb), { id: 'j040' }), 441), 'j2')), 'j check: 七下 needs 280～440 words');
jbad('past tense in 七上', a => { a.body[1][2] = 'Club Day was last Friday afternoon.'; }, /過去式/);
jbad('did-question in 七上', a => { a.qs[1].q = 'Where did students make a robot?'; }, /過去式/);
ok(!/過去式/.test(CK.checkArt(Object.assign(clone(jb), { id: 'j046', body: jb.body.map((b, i) => i === 1 ? ['Club Day was last Friday afternoon.'].concat(b.slice(1)) : b) }), 'j3').E.join(' ')), 'j check: j046 may use past tense');
jbad('sentence > 22 words', a => { a.body[1][0] = 'Are you a new student at our school and do you want to find a good club with your new friends this year at Club Day?'; }, /句子太長/);
jbad('3 questions', a => { a.qs = a.qs.slice(0, 3); }, /題數 3/);
jbad('> 4 off-list words', a => { a.gloss = { laboratory: '實驗室', microscope: '顯微鏡', telescope: '望遠鏡', volcano: '火山', galaxy: '銀河' }; a.body[1][0] = 'We have a laboratory, a microscope, a telescope, a volcano, and a galaxy.'; }, /最多 4 個/);
jbad('B1 word (lexicon = 2000 字表)', a => { a.body[1][0] = 'Are you a new student at our laboratory?'; }, /字表外/);
ok(/genre/.test(CK.checkArt(Object.assign(clone(base), { genre: 'table' }), 's0').E.join(' ')) && !/genre/.test(CK.checkArt(Object.assign(clone(jb), { genre: 'table' }), 'j0').E.join(' ')), 'genre table: j only (e/m/h keep the original 8)');
ok(CK.chartErr('x', Array.from({ length: 8 }, () => Object.assign(clone(jb), { genre: 'story' }))).length === 1 && CK.chartErr('x', Array.from({ length: 8 }, (_, i) => Object.assign(clone(jb), { genre: i < 2 ? 'table' : 'story' }))).length === 0, 'j check: chart genres ≥ 1/4');
ok(CK.mixErr('x', Array.from({ length: 8 }, () => Object.assign(clone(jb), { qs: jb.qs.map(q => Object.assign({}, q, { k: 'detail' })) })), CK.JMIX).some(x => /題型配比/.test(x)), 'j check: JMIX mix');
// 順序與進度：j 排在 e／m／h 後面、照 id；j 不鎖順序；完成 j 之後 p 不變（p 只算 e／m／h）
const jx = [jb, Object.assign(clone(jb), { id: 'j002', title: 'B' }), Object.assign(clone(jb), { id: 'j001', title: 'A' })], MIXA = S0.concat(jx);
ok(ER.order(MIXA).slice(-3).map(a => a.id).join() === 'j000,j001,j002' && ER.seq(MIXA).length === 10 && ER.jArts(MIXA).length === 3, 'j: order after e/m/h, by id; seq / jArts');
ok(ER.next(MIXA, {}).id === O[0].id && ER.jNext(MIXA, {}).id === 'j000', 'j: next (e/m/h) and jNext are separate');
ok(ER.canOpen(MIXA, {}, 'j002') === 'ok' && ER.canOpen(MIXA, {}, 'j099') === 'missing', 'j: not locked to order (j002 opens before j000)');
let js1 = ER.finish({}, jx[1], ER.grade(it(1, 1, 1, 1)), t0);
ok(js1.fresh && ER.upTo(MIXA, js1.st) === 0 && ER.syncIn(MIXA, js1.st) === null && js1.st.p === undefined, 'j: finishing j002 does not change p (p counts e/m/h only)');
ok(ER.jNext(MIXA, js1.st).id === 'j000' && ER.todayCount(js1.st, t0) === 1, 'j: jNext = first unfinished j; counts as today (daily 英文閱讀 1 篇)');
js1 = ER.finish(js1.st, jx[1], ER.grade(it(1, 1, 1, 1)), t0 + 1);
ok(ER.canOpen(MIXA, js1.st, 'j002') === 'locked', 'j: passed twice → locked (local)');
// 舊資料相容：只有 e／m／h 的紀錄＋別台 p；j 紀錄混在 a 裡也不影響 p
const old = { a: { [O[0].id]: { t: 1, n: 1, done: t0 }, j001: { t: 1, n: 1, done: t0 } }, ok: {}, p: 2 }, oldIn = ER.syncIn(MIXA, old);
ok(oldIn && oldIn.p === 2 && ER.next(MIXA, oldIn).id === O[2].id && ER.jNext(MIXA, oldIn).id === 'j000', 'j: old store (e/m/h + p) still syncs; j records do not move p');
ok(ER.parseMk('er:j001:q5').a === 'j001' && ER.parseMk('er:x001:q1') === null, 'j: mistakes id er:j001:q5');

// 8b. 國二 j 級（2026-12-03，G8_ENGLISH_SPEC §8）：j061～j090 八上、j091～j120 八下；j4～j6 三位作者
ok(ER.LV[4].n === 120 && ER.jTerm('j060').name === '七下' && ER.jTerm('j061').name === '八上' && ER.jTerm('j090').name === '八上' && ER.jTerm('j091').name === '八下' && ER.jTerm('j120').g === 'J2' && ER.jTerm('j001').g === 'J1', 'j8: LV[4].n 120, jTerm 八上／八下, g J1／J2');
ok(['j4', 'j5', 'j6'].map(k => CK.OWN[k].j.join('-')).join() === '61-80,81-100,101-120', 'j8: j4～j6 own j061～j120, 20 each');
const jr8 = CK.run(['j4', 'j5', 'j6']);
ok(jr8.errors.length === 0 && ['j4', 'j5', 'j6'].every(k => jr8.info.some(x => x.indexOf('data/' + k + '.js 還沒有') === 0) || fs.existsSync(path.join(root, 'english-reading', 'data', k + '.js'))), 'j8: missing j4～j6 → no error, info 即將推出 (' + jr8.errors.join(' / ') + ')');
// 樣本 j000 是七上（≤ 320 字）→ 補到 ≥ 400 字＝八上 320～480、八下 360～560 都在範圍內
const j8 = (id, mut) => { const a = padTo(clone(jb), 400); a.id = id; a.qs = a.qs.concat([Object.assign(clone(a.qs[1]), { id: 'q5', why: '第五題的中文解說寫在這裡。' })]).slice(0, 5); if (mut) mut(a); return CK.checkArt(a, +id.slice(1) <= 80 ? 'j4' : 'j5'); };
const e8 = (id, mut) => j8(id, mut).E.join(' | ');
ok(!/字數|題數|句子太長/.test(e8('j061')) && !/字數/.test(e8('j091')), 'j8: padded sample fits 八上 320～480 / 八下 360～560 / 5 題 (' + e8('j061') + ')');
ok(/國二八上要 320～480/.test(e8('j061', a => fitTo(a, 309))) && /國二八上要 320～480/.test(e8('j061', a => fitTo(a, 481))) && /國二八下要 360～560/.test(e8('j091', a => fitTo(a, 349))) && /國二八下要 360～560/.test(e8('j091', a => fitTo(a, 561))), 'j8: 字數 八上 320～480、八下 360～560');
ok(/題數 4，國二八上要 5 題/.test(e8('j061', a => { a.qs = a.qs.slice(0, 4); })), 'j8: 每篇 5 題');
const S24 = 'Are you a new student here and do you want to find a good club with your new friends at Club Day this year?';
ok(!/句子太長/.test(e8('j061', a => { a.body[1][0] = S24; })) && /句子太長/.test(CK.checkArt(Object.assign(clone(jb), { body: jb.body.map((b, i) => i === 1 ? [S24].concat(b.slice(1)) : b) }), 'j0').E.join(' ')), 'j8: 句長 ≤ 25（國一照舊 22）');
const GL5 = { laboratory: '實驗室', microscope: '顯微鏡', telescope: '望遠鏡', volcano: '火山', galaxy: '銀河' };
ok(!/最多 \d 個/.test(e8('j061', a => { a.gloss = GL5; a.body[1][0] = 'We have a laboratory, a microscope, a telescope, a volcano, and a galaxy.'; })) && /最多 5 個/.test(e8('j061', a => { a.gloss = Object.assign({ dinosaur: '恐龍' }, GL5); a.body[1][0] = 'We have a laboratory, a microscope, a telescope, a volcano, a dinosaur, and a galaxy.'; })), 'j8: 表外字 ≤ 5');
const g8s = s => a => { a.body[1][0] = s; };
ok(/附加問句/.test(e8('j061', g8s("Club Day is fun, isn't it?"))) && !/附加問句/.test(e8('j091', g8s("Club Day is fun, isn't it?"))), 'j8: tag question blocked in 八上 only');
ok(/比較級／最高級「than」/.test(e8('j061', g8s('The art club is bigger than the music club.'))) && /as big as/.test(e8('j090', g8s('The art club is as big as the music club.'))) && !/八上/.test(e8('j091', g8s('The art club is bigger than the music club.'))), 'j8: than / as…as blocked in 八上, ok in 八下');
ok(/the biggest/.test(e8('j061', g8s('The art club is the biggest club in our school.'))) && /the most/.test(e8('j061', a => { a.qs[1].q = 'Which club is the most popular?'; })) && !/最高級/.test(e8('j061', g8s('The forest club meets in the west building.'))), 'j8: superlatives (the -est, the most, in questions too) blocked in 八上; forest / west are not');
ok(/完成式/.test(e8('j091', g8s('We have eaten lunch in the hall.'))) && /被動/.test(e8('j101', g8s('The robot was made by the science club.'))) && !/被動/.test(e8('j091', g8s('Ben was born in Tainan.'))), 'j8: perfect / passive blocked in all 國二 (born ok)');
ok(j8('j091', g8s('The room was cleaned on Monday.')).W.some(w => /可能是完成式／被動/.test(w)) && !/被動/.test(e8('j091', g8s('The room was cleaned on Monday.'))), 'j8: regular -ed after be only warns');
ok(!/附加問句|完成式|被動/.test(CK.checkArt(Object.assign(clone(jb), { id: 'j040', body: jb.body.map((b, i) => i === 1 ? ["Club Day is fun, isn't it?", 'We have eaten lunch.'].concat(b.slice(2)) : b) }), 'j2').E.join(' ')), 'j8: 國一 j001～j060 not affected by the 國二 grammar checks');
ok(CK.TOPICS.career && CK.TOPICS.safety && CK.TOPICS.gender, 'j8: topics career / safety / gender');
ok(CK.chartErr('x', Array.from({ length: 9 }, (_, i) => Object.assign(clone(jb), { genre: i < 2 ? 'table' : 'story' })), CK.CHART8, 3).length === 1 && CK.chartErr('x', Array.from({ length: 9 }, (_, i) => Object.assign(clone(jb), { genre: i < 3 ? 'table' : 'story' })), CK.CHART8, 3).length === 0 && CK.CHART8.indexOf('letter') < 0, 'j8: chart genres ≥ 1/3 (letter not counted)');
ok(CK.mixErr('x', Array.from({ length: 8 }, () => Object.assign(clone(jb), { qs: jb.qs.map((q, i) => Object.assign({}, q, { k: ['main', 'main', 'detail', 'infer', 'vocab'][i] })) })), CK.JMIX8).some(x => /主旨 40%/.test(x)), 'j8: JMIX8 mix (main ≤ 20%)');
const jx8 = jx.concat([Object.assign(clone(jb), { id: 'j061', title: 'C' })]);
ok(ER.jNext(jx8, {}, 'J2').id === 'j061' && ER.jNext(jx8, {}, 'J1').id === 'j000' && ER.jNext(jx8, {}).id === 'j000', 'j8: jNext(arts, st, g) filters by grade');

// 7. 接線：頁面載入順序、入口卡片（部署夾的 html 帶 ?v=，所以用 src="reading.js 找）
const html = fs.readFileSync(path.join(root, 'english-reading', 'index.html'), 'utf8');
const pos = s => html.indexOf(s);
ok(pos('nocopy.js') > 0 && pos('nocopy.js') < pos('</head>'), 'page: nocopy.js in <head>');
ok(pos('syncmerge.js') > 0 && pos('kids-daily.js') > pos('syncmerge.js') && html.search(/src="reading\.js/) > pos('data/a5.js') && pos('data/s0.js') > pos('reading-core.js'), 'page: script order');
['s0', 'a1', 'a2', 'a3', 'a4', 'a5', 'j0', 'j1', 'j2', 'j3', 'j4', 'j5', 'j6'].forEach(k => ok(html.includes('data/' + k + '.js'), 'page loads data/' + k + '.js'));
ok(pos('<script src="data/j0.js') > pos('data/a5.js') && pos('data/j3.js') > pos('<script src="data/j0.js') && html.search(/src="reading\.js/) > pos('data/j6.js') && pos('data/j6.js') > pos('data/j3.js') && pos('<script src="../grades.js') > pos('<script src="../kids-auth.js') && pos('<script src="../grades.js') < html.search(/src="reading\.js/), 'page: j0～j3 after a5, grades.js before reading.js');
const js = fs.readFileSync(path.join(root, 'english-reading', 'reading.js'), 'utf8');
ok(js.includes("KidsCoins.answer(!!ok, 'english')") && js.includes("KidsDaily.rec('english', !!ok, null, prev, tr)") && js.includes("KG.main() === 'G5' && ER.isJ(a) ? ER.jTerm(a.id).g : undefined") && js.includes("KidsDaily.finish('er', fresh)") && js.includes('KidsMistakes.record(ER.MK_SUBJ'), 'page: coins / daily / mistakes hooks');
ok(/id: 'reading', title: '英文閱讀測驗'[^\n]*href: 'english-reading\/index.html'/.test(fs.readFileSync(path.join(root, 'subjects.js'), 'utf8')), 'subjects.js: english harbour card');
ok(fs.readFileSync(path.join(root, 'subjects.js'), 'utf8').includes("A('📰', '英文閱讀測驗 200 篇（從簡單的開始）', 'english-reading/index.html')"), 'subjects.js: 英文科頁「✏️ 練」的英文閱讀（2026-12-02，原 #en 入口卡）');

console.log(`english-reading: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
