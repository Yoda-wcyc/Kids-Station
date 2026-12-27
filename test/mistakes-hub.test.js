// mistakes-hub.test.js — 📕 我的錯題本（mistakes.html）的讀取轉接層：每科讀對、空資料不報錯、畢業的題不列、今天要複習只算社會自然
// 用法：node test/mistakes-hub.test.js
'use strict';
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '..');
const H = require(path.join(root, 'mistakes-hub.js')), K = require(path.join(root, 'kids-mistakes.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL mistakes-hub:', m); } };
const TW = s => Date.parse(s + '+08:00'), NOW = TW('2026-12-02T20:00:00'), today = K.dayIdx(NOW);
const tab = (d, k) => d.tabs.find(t => t.k === k), grp = (d, k, g) => tab(d, k).groups.find(x => x.key === g);
const live = (t, p, extra) => Object.assign({ c: 0, w: 1, t, u: t, p }, extra || {});
const dead = t => ({ d: 1, w: 2, t, u: t + 1 });

// ---- 空資料：null、壞掉的、陣列，都不報錯、全部 0 ----
[[null, null], [undefined, undefined], ['x', 3], [[], []], [{ math: 'bad', social: [] }, { a: 'b' }]].forEach(([kids, ke], i) => {
  let d = null; try { d = H.build({ kids, ke }, { now: NOW }); } catch (e) { ok(false, 'empty #' + i + ' threw ' + e.message); return; }
  ok(d.due === 0 && d.dueBy.length === 0, 'empty #' + i + ': due 0');
  ok(d.tabs.map(t => t.k).join() === 'chinese,math,english,social,science,explore', 'empty #' + i + ': 6 tabs in order');
  ok(d.tabs.every(t => t.total === 0 && t.groups.length >= 1 && t.groups.every(g => g.n === 0 && g.items.length === 0)), 'empty #' + i + ': all zero, main group still shown');
});
ok(H.build().tabs.length === 6, 'build() with no args');

// ---- 假資料 ----
const kids = {
  chinese: { 'r01:q1': live(100, { a: 'r01', q: 'q1', t: '小鎮的燈', s: '作者為什麼點燈？', ans: '想念家人' }), 'r02:q2': dead(90) },
  math: {
    'fa:1_3+3_4': live(300, { type: 'fracadd', v: [0, 1, 3, 0, 3, 4], op: '+', q: '1/3 + 3/4' }),
    'mul:lcm:12,18': live(200, { type: 'multiples', k: 'lcm', v: [12, 18], q: '12 和 18 的最小公倍數' }),
    'eq:2x+3=7': dead(250),
    'pp:15': live(150, { type: 'paper', set: 'p', pid: '15', src: '期中考', tag: 'x', q: '第 15 題：長方形周長' })
  },
  social: {
    'u3|F|c1': live(500, { u: 'u3', k: 'F', s: '清朝的政策', a: '開山撫番' }, { due: today }),          // 今天到期
    'u3|w|p1|圳': live(400, { u: 'u4', k: 'w', s: '興建嘉南大圳', a: '嘉南大圳' }, { due: today + 2 }), // 還沒到期
    'u3|q|old': live(10, { u: 'u3', k: 'q', s: '舊錯題沒有 due', a: '當作今天到期' }),                     // 沒 due＝今天到期
    'u3|q|grad': dead(450)
  },
  science: { 'u1|q|x': live(50, { u: 'u1', k: 'q', s: '石蕊試紙遇到醋', a: '變紅' }, { due: today + 1 }) },
  geo: { 't1-p04': live(60, { ty: 'tap', s: '臺北在哪裡？' }), 'w3-t02': dead(70) },
  ai: { 'hallu|2': live(80, { pg: 'hallu', q: 'AI 會不會唬爛？', opts: ['會', '不會'], c: 0 }) },
  finance: { 'f2u3-p04': live(85, { u: 'f2u3', s: '小明存了 30 元，<b>再存</b> 20 元' }), 'f1u1-t5': dead(84) },
  gept: {
    'e-L1-01-03': live(40, { u: 'e', pt: 'L1', s: 'Look at the picture.' }),
    'i-M-01-R3-12': live(41, { u: 'i', pt: 'R3', s: 'What is the main idea?' }),
    'er:e001:q1': live(42, { u: 'r', s: 'Who is Lily?' }),
    'e-L1-01-04': dead(43)
  }
};
const ke = {
  'w:cat:spell': { c: 1, w: 2, t: 900, u: 900 },
  'w:dog:zh2en': { c: 0, w: 1, t: 800, u: 800 },
  'w:bird:speak': { c: 0, w: 1, t: 950, u: 950 },  // 🎤 題：不能錄音的裝置不算
  'w:fish:en2zh': { d: 1, w: 3, t: 700, u: 701 },  // 畢業
  'w:gone:spell': { c: 0, w: 1, t: 999, u: 999 }   // 題庫裡沒有了
};
const byId = { 'w:cat:spell': { type: 'spell', title: 'cat　貓' }, 'w:dog:zh2en': { type: 'zh2en', title: 'dog　狗' }, 'w:bird:speak': { type: 'speak', title: 'bird　鳥' }, 'w:fish:en2zh': { type: 'en2zh', title: 'fish　魚' } };
const types = { spell: '聽寫拼字', zh2en: '看中文選英文', speak: '🎤 說說看', en2zh: '看英文選中文' };
const d = H.build({ kids: JSON.parse(JSON.stringify(kids)), ke }, { now: NOW, en: { byId, types, canSpeak: false } });

// 國語
const zh = grp(d, 'chinese', 'chinese');
ok(zh.n === 1 && zh.items[0].text === '作者為什麼點燈？' && zh.items[0].badge === '小鎮的燈', 'chinese: 1 live, text from p.s, badge from p.t');
ok(zh.go === 'index.html#s/chinese/mistakes-go' && zh.gate === 'chinese', 'chinese → existing mistakes-go, gated');
// 數學（紙本分開）
const m = grp(d, 'math', 'math'), pp = grp(d, 'math', 'paper');
ok(m.n === 2 && m.items.map(x => x.id).join() === 'fa:1_3+3_4,mul:lcm:12,18', 'math: 2 live non-paper, newest first, graduated eq: not listed');
ok(m.items[0].badge === '異分母加減' && m.items[0].text === '1/3 + 3/4', 'math: fracadd badge + text');
ok(m.go === 'index.html#s/math/mistakes-go' && m.gate === 'math', 'math → mistakes-go (subjects.js mathMkSrc picks balance/fracadd/…)');
ok(pp && pp.n === 1 && pp.go === 'index.html#s/math/paper-mk' && pp.items[0].badge === '期中考', 'math paper group → #s/math/paper-mk');
ok(tab(d, 'math').total === 3, 'math tab total 3');
// 英文：ke_mistakes＋英檢（依級）＋英文閱讀
const E = grp(d, 'english', 'english');
ok(E.n === 2 && E.items.map(x => x.id).join() === 'w:cat:spell,w:dog:zh2en', 'english: graduated, missing-from-bank and (no mic) speak not listed; newest first');
ok(E.items[0].text === 'cat　貓' && E.items[0].badge === '聽寫拼字' && E.items[0].c === 1, 'english: title/type from engine byId');
ok(E.go === 'index.html#mistakes/go' && E.all === 'index.html#mistakes' && !E.gate && !E.twoStep, 'english → app.js #mistakes/go (one step)');
const d2 = H.build({ kids, ke }, { now: NOW, en: { byId, types, canSpeak: true } });
ok(grp(d2, 'english', 'english').n === 3, 'english: speak counted when the device can record');
ok(grp(d, 'english', 'gept-e').n === 1 && grp(d, 'english', 'gept-e').go === 'gept/practice.html?mistakes=1&lv=e', 'gept 初級: 1 live (graduated not listed) → practice.html?mistakes=1&lv=e');
ok(grp(d, 'english', 'gept-i').n === 1 && !grp(d, 'english', 'gept-u') && !grp(d, 'english', 'gept-a'), 'gept 中級 listed; empty levels hidden');
ok(grp(d, 'english', 'reading').n === 1 && grp(d, 'english', 'reading').go === 'english-reading/index.html?mistakes=1' && grp(d, 'english', 'reading').items[0].text === 'Who is Lily?', 'english reading (gept p.u r) → english-reading ?mistakes=1');
ok(tab(d, 'english').total === 5, 'english tab total 2+1+1+1');
// 社會、自然：今天要複習
const so = grp(d, 'social', 'social'), sc = grp(d, 'science', 'science');
ok(so.n === 3 && so.due === 2 && so.review === 'index.html#s/social/review', 'social: 3 live, 2 due (due today + no due), review link');
ok(so.items[0].text === '清朝的政策' && so.items[0].badge === '閃卡', 'social: flashcard text/badge');
ok(so.items[1].text === '興建＿＿' && so.items[1].badge === '考考自己', 'social: 考考自己 blanked');
ok(sc.n === 1 && sc.due === 0, 'science: due tomorrow → not today');
ok(d.due === 2 && d.dueBy.length === 1 && d.dueBy[0].k === 'social' && d.dueBy[0].due === 2, 'today due: social 2, science 0, others never counted');
ok(H.build({ kids }, { now: NOW + 864e5 }).due === 3, 'next day: science due too');
// 探索：地理＋AI
const geo = grp(d, 'explore', 'geo'), ai = grp(d, 'explore', 'ai');
ok(geo.n === 1 && geo.items[0].badge === '📍 點地圖' && geo.go === 'index.html#s/geo/mistakes-go' && geo.gate === 'social', 'geo → mistakes-go, quota kind social');
ok(ai.n === 1 && ai.go === 'index.html#s/ai/mistakes-go' && ai.items[0].text === 'AI 會不會唬爛？', 'ai → mistakes-go (aiPlay)');
const fin = grp(d, 'explore', 'finance');
ok(fin && fin.n === 1 && fin.go === 'finance/unit.html?mistakes=1' && !fin.gate && !fin.all && fin.items[0].badge === '第 2 級・單元 3' && fin.items[0].text === '小明存了 30 元，再存 20 元', 'finance (explore) → finance/unit.html?mistakes=1, badge from p.u, graduated not listed');
ok(!grp(H.build({ kids: { ai: kids.ai } }, { now: NOW }), 'explore', 'finance'), 'finance group hidden when empty');
ok(tab(d, 'explore').total === 3 && tab(d, 'explore').due === 0, 'explore total 3, no schedule');
// 唯讀：build 不改輸入
ok(JSON.stringify(H.build({ kids, ke }, { now: NOW }) && kids) === JSON.stringify(kids), 'build does not mutate kids');
// 每組最多 5 題、round 最多 30
const many = {}; for (let i = 0; i < 40; i++) many['r' + i + ':q1'] = live(1000 + i, { t: 'x', s: 'Q' + i });
const dm = grp(H.build({ kids: { chinese: many } }, { now: NOW }), 'chinese', 'chinese');
ok(dm.n === 40 && dm.items.length === 5 && dm.round === 30 && dm.items[0].text === 'Q39', 'recent 5 shown, round capped at 30');
// 頁面有載 nocopy.js、sync.js、mistakes-hub.js
const html = fs.readFileSync(path.join(root, 'mistakes.html'), 'utf8');
ok(['nocopy.js', 'syncmerge.js', 'syncauto.js', 'sync.js', 'kids-auth.js', 'kids-mistakes.js', 'engine.js', 'mistakes-hub.js'].every(s => new RegExp('src="' + s.replace('.', '\\.') + '(\\?v=[0-9a-f]+)?"').test(html)), 'mistakes.html loads nocopy, sync stack, hub');
// 接的流程都存在：subjects.js 的錯題科目、paper-mk、review；gept／閱讀的 ?mistakes=1
const subj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8');
ok(/MK_SUBJ = \['chinese', 'social', 'science', 'math', 'ai', 'geo'\]/.test(subj) && subj.includes("id: 'paper-mk'") && subj.includes("id: 'review'"), 'subjects.js still routes mistakes-go / paper-mk / review');
ok(fs.readFileSync(path.join(root, 'gept', 'gept.js'), 'utf8').includes("arg('mistakes') === '1'") && fs.readFileSync(path.join(root, 'english-reading', 'reading.js'), 'utf8').includes("P.get('mistakes') === '1'"), 'gept / english-reading still accept ?mistakes=1');

// ---- 🏝️ 三座島（12-04 DECISIONS；推翻 12-03 不隱藏）：錯題本只列目前這座島＋不分年級的；篩選列只有各島、沒有「全部」；家長 island:'*' 看全部 ----
{
  const had = global.KidsGrades, KG = (() => { const p = require.resolve(path.join(root, 'grades.js')); delete require.cache[p]; return require(p); })();   // 新的一份登記表；用完把 global.KidsGrades 還原
  KG.add(require(path.join(root, 'grades', 'j1-math.js'))); KG.add(require(path.join(root, 'grades', 'j1-english.js')));
  ['j1-chinese', 'j1-social', 'j1-science'].forEach(f => KG.add(require(path.join(root, 'grades', f + '.js'))));   // 國一五科都上線（分頁照「這座島做好的科」，12-04 再追加）
  const gk = JSON.parse(JSON.stringify(kids));
  Object.assign(gk.math, {
    'mg:g7a3-eq05': live(320, { type: 'grade', qid: 'g7a3-eq05', b: '七上 單元三', q: '(−3)×4＝？' }),
    'mg:g7b1-x01': live(310, { type: 'grade', qid: 'g7b1-x01', b: '七下 單元一', q: '二元一次方程式' }),
    'mg:g7a1-dead': dead(330),
    'mg:g5b1-a01': live(305, { type: 'grade', qid: 'g5b1-a01', b: '五下 單元一', q: '長方體體積' })
  });
  const gke = Object.assign({}, ke, { 'tb:en-g7a-u1:fill:3': { c: 0, w: 1, t: 990, u: 990 }, 'tb:hanlin-5-u1:ans:1': { c: 0, w: 1, t: 980, u: 980 } });
  const gby = Object.assign({}, byId, { 'tb:en-g7a-u1:fill:3': { type: 'fill', title: 'I ___ a student.' }, 'tb:hanlin-5-u1:ans:1': { type: 'ans', title: 'How are you?' } });
  const B = o => H.build({ kids: gk, ke: gke }, Object.assign({ now: NOW, en: { byId: gby, types, canSpeak: false }, grades: KG }, o));
  const g5 = B({ island: 'g5' }), g7 = B({ island: 'g7' }), all = B({ island: '*' });
  const keys = (d, k) => tab(d, k).groups.map(g => g.key).join();
  // 五六年級島：國一的組不列
  ok(keys(g5, 'math') === 'math,paper' && grp(g5, 'math', 'math').n === 3 && grp(g5, 'math', 'math').label === '數學' && tab(g5, 'math').total === 4, '島 g5：數學只剩五六年級＋紙本（國一題不列）: ' + keys(g5, 'math'));
  ok(keys(g5, 'english') === 'english,gept-e,gept-i,reading' && grp(g5, 'english', 'english').n === 3 && !grp(g5, 'english', 'english').items.some(x => /g7/.test(x.id)), '島 g5：英文主組＝五年級課本＋共用單字，國一課本不列');
  ok(grp(g5, 'chinese', 'chinese').n === 1 && grp(g5, 'social', 'social').n === 3 && g5.due === 2, '島 g5：國語、社會照列，今天要複習 2');
  // 國一島：五六年級的組（數學、紙本、國語、社會）不列；不分年級的單字、英檢照列；探索（地理、AI、財商）整個分頁不列
  const mj = grp(g7, 'math', 'math-J1');
  ok(keys(g7, 'math') === 'math-J1' && mj.n === 2 && mj.label === '數學・國一（七上・七下）' && mj.go === 'math/grade.html?mistakes=1&t=J1' && mj.items.map(x => x.id).join() === 'mg:g7a3-eq05,mg:g7b1-x01', '島 g7：數學只剩國一（畢業的不列）: ' + keys(g7, 'math'));
  ok(keys(g7, 'english') === 'english-J1,english,gept-e,gept-i,reading' && grp(g7, 'english', 'english-J1').go === 'index.html#mistakes/go&t=J1' && grp(g7, 'english', 'english').n === 2, '島 g7：本島的組排前面 → 共用（單字主組、英檢、閱讀）: ' + keys(g7, 'english'));
  ok(tab(g7, 'chinese').total === 0 && tab(g7, 'chinese').groups.length === 1 && tab(g7, 'social').total === 0 && g7.due === 0 && !tab(g7, 'explore') && g7.tabs.length === 5 && tab(g5, 'explore') && grp(g5, 'explore', 'finance').n === 1, '島 g7：國語、社會（五年級）不列、不算今天要複習；12-04 再追加：地理、AI、財商只在五六年級島 → 國一島沒有 🧩 探索分頁');
  // 篩選列：只有各島（沒有「全部」），題數＝換到那座島各分頁加起來（12-27：不分年級的單字、英檢也算；12-04 地理算五六年級島 → g5 多 1；12-04 再追加：AI、財商也只在五六年級島 → 再多 2）
  ok(g5.grades.show && g5.grades.cur === 'g5' && g5.grades.list.map(x => x.t + ':' + x.c).join() === [g5, g7].map(d => d.grades.cur + ':' + d.tabs.reduce((s, t) => s + t.total, 0)).join() && g5.grades.list[0].c > 13 && !g5.grades.list.some(x => x.t === '' || x.n === '全部') && g7.grades.cur === 'g7', '篩選列 五六年級島｜國一島（拿掉全部）: ' + JSON.stringify(g5.grades.list));
  ok(g5.grades.list[0].n === '五六年級島' && g5.grades.list[1].n === '國一島', '篩選列用島名');
  ok(B({}).grades.cur === KG.island() && B({ island: 'J9' }).grades.cur === KG.island(), '沒給／不認得的島 → 目前所在的島');
  // 家長：island:'*' 看全部
  ok(keys(all, 'math') === 'math,math-J1,paper' && tab(all, 'math').total === 6 && grp(all, 'english', 'english-J1').n === 1 && grp(all, 'chinese', 'chinese').n === 1 && all.due === 2, "家長 island:'*'：全部年級都列: " + keys(all, 'math'));
  ok(!('grades' in d) && !('track' in grp(d, 'math', 'math')) && !grp(H.build({ kids: gk }, { now: NOW }), 'math', 'math-J1') && grp(H.build({ kids: gk }, { now: NOW }), 'math', 'math').n === 5, 'grade: 沒給 grades（舊宿主）＝跟以前一樣不分年級');
  // inIsl（kids-mistakes、app.js 英文重練共用）：本島＋不分年級的；國二島數學不借國一；國中文法、字根冊別前綴 → 對的島
  const I = K.inIsl;
  ok(I(KG, 'math', 'mg:g7a3-x', 'g7') && !I(KG, 'math', 'mg:g7a3-x', 'g5') && I(KG, 'math', 'eq:2x=4', 'g5') && !I(KG, 'math', 'eq:2x=4', 'g7') && !I(KG, 'math', 'mg:g7a3-x', 'g8'), 'inIsl：數學分島；國二島不借國一（12-04 再追加）');
  ok(!I(KG, 'finance', 'f1u1-p03', 'g7') && I(KG, 'finance', 'f1u1-p03', 'g5') && I(KG, 'english', 'w:cat:spell', 'g8') && I(null, 'math', 'mg:g7a3-x', 'g5'), 'inIsl：財商只在五六年級島；不分年級的單字每座島都在；沒有 KidsGrades＝都在');
  ok(I(KG, 'english', 'g:g8b-should-must:12:speak', 'g8') && !I(KG, 'english', 'g:g8b-should-must:12:speak', 'g7') && I(KG, 'english', 'r:g7b-famous:word', 'g7') && !I(KG, 'english', 'r:g7b-famous:word', 'g5') && !I(KG, 'english', 'tb:hanlin-5-u1:ans:1', 'g7'), 'inIsl：國中文法 g8b-、字根 g7b- 前綴歸對島；五年級課本只在 g5');
  // kids-mistakes：數學錯題庫分組只留本島的冊；國一題的單元碼
  ok(K.unitOf('math', 'mg:g7a3-eq05', { type: 'grade' }) === 'g7a3' && K.unitOf('math', 'mg:g7b14-v2', { type: 'grade' }) === 'g7b14' && K.unitOf('math', 'mg:g5b1-a01', { type: 'grade' }) === 'g5b1', 'unitOf: 國一 grade 題 → g7a3、g7b14');
  const UL = [['g5a1', '多位小數與加減'], ['g5b1', '體積', '五下 單元一']], u5 = K.gradeUlist(UL, KG, 'g5'), u7 = K.gradeUlist(UL, KG, 'g7');
  ok(u5.map(x => x[0]).join() === 'g5a1,g5b1', 'gradeUlist 島 g5：只留五六年級的冊');
  ok(u7.length === 11 + 14 && u7[0][0] === 'g7a1' && u7[24][0] === 'g7b14' && u7[24][2] === '七下 單元十四' && !u7.some(x => /^g5/.test(x[0])) && K.gradeUlist(UL, KG, 'g8').length === 0, 'gradeUlist 島 g7：七上 11、七下 14（五年級不列）；國二島不借國一＝空');
  if (had) global.KidsGrades = had; else delete global.KidsGrades;
  ok(K.gradeUlist(UL, null).length === 2 && K.gradeUlist(UL.concat([['g7a1', 'x', '七上 單元一']]), KG, 'g7').filter(x => x[0] === 'g7a1').length === 1, 'gradeUlist: 沒有 KidsGrades＝原樣；已經在清單的單元不重複');
  // app.js 英文錯題重練：沒帶 &t= 時照島篩（inIsl）、不再 KG.order；換島重畫；家長頁的錯題數照舊算全部
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), pm = app.slice(app.indexOf('function pMistakes'), app.indexOf('// ---------- 家長 ----------'));
  ok(/KM\._core\.inIsl\(KG, 'english', id\)/.test(pm) && !/KG\.order/.test(pm) && /addEventListener\('kids:island', \(\) => \{ if \(location\.hash === '#mistakes'\) pMistakes\(''\)/.test(app), 'app.js #mistakes：照島篩、聽 kids:island 重畫');
  ok(/錯題[庫本] \$\{mistakeIds\(\)\.length\} 題/.test(app), 'app.js 家長頁：錯題數照舊算全部（mistakeIds 不篩島）');
  ok(/addEventListener\('kids:island', render\)/.test(html), 'mistakes.html：聽 kids:island 重畫');
}

// ---- 🎓 國二英文課本（E8-D）：J2 線開了（國二英文登記檔 ready）→ 錯題另成「國二英文課本」組、篩選列多「國二」；寫法照國一 ----
{
  const had = global.KidsGrades, en2 = require(path.join(root, 'grades', 'j2-english.js')), r2 = en2.ready;   // 登記檔 require 時會自己 add（同年級同科只收第一次）→ 先拿到物件、改 ready 再 add 進新的一份
  delete require.cache[require.resolve(path.join(root, 'grades.js'))];
  const KG = require(path.join(root, 'grades.js'));
  try {
    en2.ready = true;   // 測試用：當作已上線（finally 還原）
    KG.add(require(path.join(root, 'grades', 'j1-english.js'))); KG.add(en2);
    const k2 = Object.assign({}, ke, { 'tb:en-g8a-u1:sn:3': { c: 0, w: 1, t: 995, u: 995 }, 'tb:en-g7a-u1:fill:3': { c: 0, w: 1, t: 990, u: 990 } });
    const b2 = Object.assign({}, byId, { 'tb:en-g8a-u1:sn:3': { type: 'fill', title: 'It rained yesterday.' }, 'tb:en-g7a-u1:fill:3': { type: 'fill', title: 'I ___ a student.' } });
    const B2 = o => H.build({ kids: {}, ke: k2 }, Object.assign({ now: NOW, en: { byId: b2, types, canSpeak: false }, grades: KG }, o));
    const d2 = B2({ island: 'g8' }), e2 = grp(d2, 'english', 'english-J2');
    ok(KG.TRACKS.join() === 'G5,J1,J2' && e2 && e2.n === 1 && e2.label === '國二英文課本' && e2.go === 'index.html#mistakes/go&t=J2' && tab(d2, 'english').groups[0].key === 'english-J2' && !grp(d2, 'english', 'english-J1'), 'J2（國二島）: 國二英文課本另成一組排最前 → #mistakes/go&t=J2；國一課本不列');
    ok(d2.grades.show && d2.grades.list.map(x => x.t + ':' + x.c).join() === 'g5:2,g7:3,g8:3' && d2.grades.cur === 'g8' && !grp(B2({ island: 'g7' }), 'english', 'english-J2') && grp(B2({ island: 'g7' }), 'english', 'english-J1').n === 1, 'J2: 篩選列多「國二島」；國一島不列國二組 ' + JSON.stringify(d2.grades.list));
    // 12-04 正式站實測：國中文法（g:g8b-…）、字根（r:g7b-…）不混進「英文課本」，各自一組；家長看全部（'*'）一樣分組
    const k3 = Object.assign({}, k2, { 'g:g8b-should-must:12': { c: 0, w: 1, t: 996, u: 996 }, 'r:g8a-uni:word': { c: 0, w: 1, t: 997, u: 997 }, 'r:g7b-famous:word': { c: 0, w: 1, t: 998, u: 998 } });
    const b3 = Object.assign({}, b2, { 'g:g8b-should-must:12': { type: 'mc', title: 'should' }, 'r:g8a-uni:word': { type: 'root-word', title: 'uniform' }, 'r:g7b-famous:word': { type: 'root-word', title: 'famous' } });
    const B3 = o => H.build({ kids: {}, ke: k3 }, Object.assign({ now: NOW, en: { byId: b3, types, canSpeak: false }, grades: KG }, o)), d3 = B3({ island: 'g8' }), dA = B3({ island: '*' });
    const g3 = k => grp(d3, 'english', k), gA = k => grp(dA, 'english', k);
    ok(g3('english-J2').n === 1 && g3('english-g-J2').n === 1 && g3('english-g-J2').label === '國二英文文法' && g3('english-g-J2').go === 'index.html#mistakes/go&t=J2&k=g' && g3('english-r-J2').n === 1 && g3('english-r-J2').label === '國二字根字首' && !g3('english-r-J1'),
      '國二島：文法、字根各自一組（國二英文文法／國二字根字首），不在英文課本組；國一字根不列 ' + tab(d3, 'english').groups.map(g => g.key + ':' + g.n).join());
    ok(gA('english-J1').n === 1 && gA('english-r-J1').n === 1 && gA('english-J2').n === 1 && gA('english-g-J2').n === 1 && gA('english-r-J2').n === 1 && tab(dA, 'english').total === tab(B2({ island: '*' }), 'english').total + 3, '家長看全部：題數全部都在（只是分組）');
  } finally { en2.ready = r2; if (had) global.KidsGrades = had; else delete global.KidsGrades; }
}

// ---- 📙 國中國文（jc: 開頭，JC-W）：國語分頁另成「國文・國一／國二」組、照年級篩、重練連 jh.html?mistakes=1 ----
{
  const zk = { chinese: { 'r01:q1': live(100, { a: 'r01', q: 'q1', s: '國語題' }), 'jc:hl-g7a-u1:p01': live(300, { s: '夏夜題' }), 'jc:hl-g7b-u9:t02': live(200, { s: '謝天題' }), 'jc:kh-g8a-u7:p03': live(250, { s: '愛蓮說題' }), 'jc:kh-g8a-u8:p04': dead(260) } };
  let d = H.build({ kids: zk }, { now: NOW });
  const zt = tab(d, 'chinese');
  ok(zt.groups.map(g => g.key).join() === 'chinese,jc-J1,jc-J2' && grp(d, 'chinese', 'chinese').n === 1 && grp(d, 'chinese', 'jc-J1').n === 2 && grp(d, 'chinese', 'jc-J2').n === 1 && zt.total === 4, 'jc: 國語 1 題、國文國一 2 題、國二 1 題（畢業的不列）' + zt.groups.map(g => g.key + ':' + g.n));
  ok(grp(d, 'chinese', 'jc-J1').label === '國文・國一' && grp(d, 'chinese', 'jc-J1').go === 'chinese/jh/jh.html?mistakes=1&t=J1' && grp(d, 'chinese', 'jc-J2').go === 'chinese/jh/jh.html?mistakes=1&t=J2', 'jc: 組名、重練連到 chinese/jh/jh.html?mistakes=1&t=<年級>');
  ok(H.build({ kids: { chinese: { 'r01:q1': live(1, {}) } } }, { now: NOW }).tabs.find(t => t.k === 'chinese').groups.length === 1, 'jc: 沒有國文錯題 → 不多出空組');
  // 照年級篩：國一檢視只留國一國文（國語是 G5 → 濾掉）
  const had = global.KidsGrades;
  delete require.cache[require.resolve(path.join(root, 'grades.js'))];
  const KG = require(path.join(root, 'grades.js'));
  try {
    global.KidsGrades = KG; KG.add(require(path.join(root, 'grades', 'j1-chinese.js'))); KG.add(require(path.join(root, 'grades', 'j2-chinese.js')));
    // 12-04 四冊全開：照檔案國一兩冊、國二都成組；再模擬只開七上，七下、國二的錯題不列
    d = H.build({ kids: zk }, { now: NOW, grades: KG, island: 'g7' });
    ok(grp(d, 'chinese', 'jc-J1').n === 2 && !grp(d, 'chinese', 'jc-J2') && grp(H.build({ kids: zk }, { now: NOW, grades: KG, island: '*' }), 'chinese', 'jc-J2').n === 1, 'jc: 照登記檔（四冊全開）→ 篩國一有七上七下 2 題、不篩時國二成組');
    const zall = KG.entries('chinese').reduce((a, e) => a.concat(e.books), []), zr = zall.map(b => b.ready);
    zall.forEach(b => { b.ready = b.id === 'g7a'; });
    d = H.build({ kids: zk }, { now: NOW, grades: KG, island: 'g7' });
    ok(!grp(d, 'chinese', 'chinese') && grp(d, 'chinese', 'jc-J1').n === 1 && grp(d, 'chinese', 'jc-J1').items[0].id === 'jc:hl-g7a-u1:p01' && !grp(d, 'chinese', 'jc-J2'), 'jc: 篩國一 → 只剩國一國文七上（七下沒開、國二的、國語的濾掉）');
    ok(!grp(H.build({ kids: zk }, { now: NOW, grades: KG, island: '*' }), 'chinese', 'jc-J2'), 'jc: 有登記檔時，沒開的冊（國二）不成組');
    zall.forEach((b, i) => { if (zr[i] == null) delete b.ready; else b.ready = zr[i]; });   // 還原成登記檔原樣
    d = H.build({ kids: zk }, { now: NOW, grades: KG, island: 'g5' });
    ok(grp(d, 'chinese', 'chinese').n === 1 && !grp(d, 'chinese', 'jc-J1'), 'jc: 篩五年級 → 只剩國語');
    ok(grp(H.build({ kids: zk }, { now: NOW, grades: KG, island: '*' }), 'chinese', 'jc-J1').track === 'J1', 'jc: 組上標年級（篩選列計數用）');
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; }
}

// ---- 🌏 國一社會（s7:，p 沒有題目文字）、🔬 國一自然（g7a3|X|…）：各自另成「社會・國一」「自然・國一」組，重練開國中頁；不算 🔁 今天要複習 ----
{
  const had = global.KidsGrades, gp = require.resolve(path.join(root, 'grades.js')), hadMod = require.cache[gp];   // 用完還原 require 快取：smoke 同程序後面的測試看不到社會／自然登記
  delete require.cache[gp];
  const KG = require(path.join(root, 'grades.js'));
  global.KidsGrades = KG;   // 登記檔第一次 require 會自己登記到 global.KidsGrades：先指到這份新的，免得登記進共用那份
  KG.add(require(path.join(root, 'grades', 'j1-social.js'))); KG.add(require(path.join(root, 'grades', 'j1-science.js')));
  try {
    const sk = { social: { 'u1|q|a1': live(100, { k: 'q', s: '五年級社會題', u: 'u1' }), 's7:g7ag1-p03': live(300, { ty: 's7', b: '七上', k: 'g' }), 's7:g7bh2-t11': live(200, { ty: 's7', b: '七下', k: 'h' }), 's7:g7am1-s1a': live(150, { ty: 's7', b: '七上', k: 'm' }) },
      science: { 'n3|X|q1': live(100, { k: 'X', s: '五年級自然題', u: 'n3' }), 'g7a3|X|q2': live(300, { k: 'X', s: '細胞題', u: 'g7a3' }) } };
    const d = H.build({ kids: sk }, { now: NOW, grades: KG, island: '*' });   // 家長看全部：兩個年級的組都在
    ok(tab(d, 'social').groups.map(g => g.key).join() === 'social,social-J1' && grp(d, 'social', 'social').n === 1 && grp(d, 'social', 'social-J1').n === 3, 's7: 社會 1 題、國一社會 3 題另成一組 ' + tab(d, 'social').groups.map(g => g.key + ':' + g.n));
    const g7 = grp(d, 'social', 'social-J1'), it = g7.items.find(x => x.id === 's7:g7ag1-p03');
    ok(g7.label === '社會・國一' && g7.go === 'social7/unit.html?mistakes=1&t=J1' && g7.track === 'J1', 's7: 組名、重練連 social7/unit.html?mistakes=1');
    ok(it.badge === '七上 地理' && it.text === '認識位置與地圖・練習第 3 題' && g7.items.find(x => x.id === 's7:g7am1-s1a').text === '第 1 次段考模擬・題組題', 's7: p 沒題目文字 → 用登記檔課名＋第幾題 ' + JSON.stringify(it));
    ok(grp(d, 'science', 'science-J1').n === 1 && grp(d, 'science', 'science').n === 1 && grp(d, 'science', 'science-J1').go === 'mindmap/science7.html?mistakes=1&t=J1', '國一自然：另成一組，重練開登記檔 page（science7.html）');
    ok(K.s7Text('s7:g7ag1-p03', null) === '練習第 3 題' && K.s7Text('nope', KG) === '', 's7Text: 沒有 KidsGrades 只寫第幾題、認不得＝空');
  } finally { if (had) global.KidsGrades = had; else delete global.KidsGrades; if (hadMod) require.cache[gp] = hadMod; else delete require.cache[gp]; }
}

console.log('mistakes-hub: ' + pass + ' passed, ' + fail + ' failed');
if (fail) process.exit(1);
