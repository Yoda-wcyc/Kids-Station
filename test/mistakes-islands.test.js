// 🏝️ 錯題重練照島（12-04 H2）：三座島上「看到的題數＝按下去出的題」、不出別座島的題、國二島數學不借國一（12-04 再追加）：node test/mistakes-islands.test.js
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL mistakes-islands:', m); } };
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

// 假瀏覽器：grades.js（三座島）＋kids-mistakes.js 瀏覽器那半（list/count/due 的 here 參數）共用同一份 localStorage
const store = {};
const LS = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
global.localStorage = LS; global.addEventListener = () => { }; global.dispatchEvent = () => { };
global.Event = function (t) { this.type = t; }; global.CustomEvent = function (t, o) { this.type = t; this.detail = o && o.detail; };
const KG = require(path.join(root, 'grades.js'));
['j1-math', 'j1-english', 'j1-chinese', 'j2-chinese', 'j2-english', 'j1-social', 'j1-science'].forEach(f => KG.add(require(path.join(root, 'grades', f + '.js'))));   // Node 裡登記檔的 this＝module.exports、不會自己 add → 明寫（同瀏覽器）
const W = { localStorage: LS, KidsGrades: KG, console, JSON, Date, Math }; W.window = W; vm.createContext(W);
vm.runInContext(read('kids-mistakes.js'), W);
const KM = W.KidsMistakes, H = require(path.join(root, 'mistakes-hub.js'));

const e = (t, p) => ({ c: 0, w: 1, t, u: t, p: p || {} });
store.kids_mistakes = JSON.stringify({
  math: { 'eq:2x+3=7': e(10, { q: '2x+3=7' }), 'mg:g5b1-a01': e(20, { type: 'grade', qid: 'g5b1-a01', q: '體積' }), 'mg:g7a3-eq05': e(30, { type: 'grade', qid: 'g7a3-eq05', q: '負數' }), 'pp:15': e(5, { type: 'paper', q: '第 15 題' }) },
  chinese: { 'r01:q1': e(10, { s: '作者為什麼點燈？' }), 'jc:hl-g7a-u2:p1': e(20, { s: '國一' }), 'jc:kh-g8a-u1:p1': e(30, { s: '國二' }) },
  social: { 'u3|q|x': e(10, { u: 'u3', k: 'q', s: '清朝' }), 's7:g7ag1-p01': e(20, { ty: 's7', b: '七上', k: 'g' }) },
  science: { 'u1|q|x': e(10, { u: 'u1', k: 'q', s: '石蕊' }), 'g7a3|X|q1': e(20, { u: 'g7a3', k: 'X', s: '國一自然' }) },
  geo: { 't1-p04': e(10, { ty: 'tap', s: '臺北在哪裡？' }) }
});
const ke = { 'w:cat:spell': e(10), 'tb:hanlin-5-u1:ans:1': e(20), 'tb:en-g7a-u1:fill:3': e(30), 'tb:en-g8a-u1:sn:3': e(40), 'g:g8b-tag:1': e(50), 'r:g8b-ment:meaning': e(60) };   // 12-04：國二文法、字根錯題（錯題本各自成組 &k=g／&k=r）
const byId = { 'w:cat:spell': { type: 'spell', title: 'cat' }, 'tb:hanlin-5-u1:ans:1': { type: 'ans', title: 'How are you?' }, 'tb:en-g7a-u1:fill:3': { type: 'fill', title: 'I ___ a student.' }, 'tb:en-g8a-u1:sn:3': { type: 'fill', title: 'It rained yesterday.' }, 'g:g8b-tag:1': { type: 'grammar-fill', title: 'tag' }, 'r:g8b-ment:meaning': { type: 'root-meaning', title: '-ment' } };
const kids = JSON.parse(store.kids_mistakes);

const WANT = {
  g5: { math: 'eq:2x+3=7,mg:g5b1-a01,pp:15', chinese: 'r01:q1', social: 'u3|q|x', science: 'u1|q|x', geo: 't1-p04', english: 'tb:hanlin-5-u1:ans:1,w:cat:spell' },
  // 12-04：地理（國小程度）只在五六年級島 → 國中島 geo 題數 0
  g7: { math: 'mg:g7a3-eq05', chinese: 'jc:hl-g7a-u2:p1', social: 's7:g7ag1-p01', science: 'g7a3|X|q1', geo: '', english: 'tb:en-g7a-u1:fill:3,w:cat:spell' },
  g8: { math: '', chinese: 'jc:kh-g8a-u1:p1', social: '', science: '', geo: '', english: 'g:g8b-tag:1,r:g8b-ment:meaning,tb:en-g8a-u1:sn:3,w:cat:spell' }
};
const TR = { g5: 'G5', g7: 'J1', g8: 'J2' }, ids = l => l.map(x => x.id).sort().join();
// app.js pMistakes 的篩選（同一條規則，下面另有靜態檢查盯著 app.js 沒改掉）
const appGo = (url, isl) => { const m = /#mistakes\/go(?:&t=(\w+))?(?:&k=([gr]))?$/.exec(url), t = m && m[1], k = m && m[2], tr = id => KG.trackOf('english', id);
  const kindOk = id => (k ? id.indexOf(k + ':') === 0 : !t || t === 'any' || !/^[gr]:/.test(id));
  return Object.keys(ke).filter(id => (t ? tr(id) === (t === 'any' ? '' : t) : KM._core.inIsl(KG, 'english', id, isl)) && kindOk(id)); };

ok(!KG.ready('math', 'J2') && KG.TRACKS.join() === 'G5,J1,J2', '前提：國二線開了、國二數學還沒做（12-04 再追加：不借國一）');
Object.keys(WANT).forEach(isl => {
  store.ke_settings = JSON.stringify({ gtrack: 'J1', gview: TR[isl] });
  ok(KG.island() === isl, isl + '：目前在這座島');
  ['math', 'chinese', 'social', 'science', 'geo'].forEach(k => {
    const shown = KM.count(k, '', true), mine = KM.list(k, '', true);
    // 實際出題的頁（grade.html、jh.js、s7.js 沒帶 &t= 時＝KG.only；mindmap.js、reading.js、subjects.js mathMkSrc／jhMkSrc＝list(…, true)）
    const played = KG.only(KM.list(k), x => x.id, { subject: k });
    ok(ids(mine) === WANT[isl][k] && ids(played) === WANT[isl][k] && shown === played.length, `${isl} ${k}：題數 ${shown}＝出題 ${played.length}（${ids(played)}）`);
    ok(played.every(x => { const g = KG.islandOfKey(x.id, k); return g === 'any' || g === isl; }), `${isl} ${k}：沒有別座島的題`);
  });
  ok(KM.count('math') === 4 && KM.count('chinese') === 3, isl + '：沒帶 here＝全部（家長專區、查單題用）');
  ok(ids(KM.due('social', '', true)) === WANT[isl].social && ids(KM.due('science', '', true)) === WANT[isl].science, isl + '：今天要複習也照島');
  // 錯題本（mistakes-hub）：每一組的題數＝那顆鈕按下去出的題；英文 #mistakes/go 跟 app.js 同一條篩選
  const d = H.build({ kids, ke }, { now: 1e3, en: { byId, types: {}, canSpeak: true }, grades: KG, island: isl });
  const en = d.tabs.find(t => t.k === 'english').groups.filter(g => /#mistakes\/go/.test(g.go));
  ok(en.every(g => appGo(g.go, isl).length === g.n), `${isl} 英文：錯題本每組題數＝#mistakes/go 出的題 ` + en.map(g => g.key + ':' + g.n + '→' + g.go.split('#')[1]).join(' '));
  const islIds = Object.keys(ke).filter(id => KM._core.inIsl(KG, 'english', id, isl));   // app.js islIds＝KEApp.mistakeN＝英文科頁題數＝#mistakes/go（沒帶 &t=）
  ok(islIds.sort().join() === WANT[isl].english && en.reduce((s, g) => s + g.n, 0) === islIds.length && appGo('#mistakes/go', isl).length === islIds.length, `${isl} 英文：科目頁題數 ${islIds.length}＝錯題本各組加總＝#mistakes/go 出的題`);
  if (isl === 'g8') {
    ok(!KM.list('math', '', true).length && !d.tabs.some(t => t.k === 'math'), 'g8：國二島數學不借國一 → 科目頁 0 題、錯題本沒有數學分頁');
  } else ok(d.tabs.some(t => t.k === 'math'), isl + '：錯題本照舊有數學分頁');
  // 12-04 再追加：還沒做的科一律不出現 → 國二島只有國語（國文）、英文；國一島五科；五六年級島五科＋探索
  ok(d.tabs.map(t => t.k).join() === { g5: 'chinese,math,english,social,science,explore', g7: 'chinese,math,english,social,science', g8: 'chinese,english' }[isl], isl + '：錯題本分頁 ' + d.tabs.map(t => t.k).join());
  // todo7 追加：國中島的國語分頁叫國文；五六年級島、家長看全部（island '*'）照舊國語
  ok(d.tabs[0].n === (isl === 'g5' ? '國語' : '國文') && H.build({ kids, ke }, { now: 1e3, en: { byId, types: {}, canSpeak: true }, grades: KG, island: '*' }).tabs[0].n === '國語', isl + '：國語分頁名 ' + d.tabs[0].n);
});
ok(KM.mathCount('grade') === 0, 'mathMore 的「接著練…錯題」也照島（國二島沒有數學錯題）');

// 靜態：各入口都接上（沒帶 &t= 照島、帶了照參數；家長專區照舊算全部）
const app = read('app.js'), sj = read('subjects.js'), jh = read('chinese/jh/jh.js'), s7 = read('social7/s7.js'), gr = read('math/grade.html'), mm = read('mindmap/mindmap.js');
ok(/tr\(id\) === \(t === 'any' \? '' : t\) : !KM \|\| KM\._core\.inIsl\(KG, 'english', id\)/.test(app), 'app.js #mistakes：&t= 照參數（any＝不分年級）、沒帶照島');
ok(app.includes("m = /^go(?:&t=(\\w+))?(?:&k=([gr]))?$/.exec(sub || '')") && app.includes("const kindOk = id => (k ? id.indexOf(k + ':') === 0 : !t || t === 'any' || !/^[gr]:/.test(id));") && app.includes("KM._core.inIsl(KG, 'english', id)) && kindOk(id))"), 'app.js #mistakes/go 認 &k=g|r（只出 g:／r:）；&t=J1／J2 課本組不含 g:／r:（12-04）');
ok(/mistakeN: \(\) => islIds\(\)\.length/.test(app) && /mistakes: islIds\(\)/.test(app) && /錯題[庫本] \$\{mistakeIds\(\)\.length\} 題/.test(app), 'app.js：英文科頁題數、練習加錯題照島；家長頁照舊全部');
ok(/list\('math', '', true\)/.test(sj) && /KM\(\)\.list\(k, '', true\)/.test(sj) && /count\(k, '', true\)/.test(sj) && /due\(k, '', true\)/.test(read('review/review.js')), 'subjects.js、review.js：練錯題選頁、這科錯題題數、今天要複習照島');
// jh.js、s7.js 是國中專頁：目前的島有這科才照島篩；停在五六年級島直接開＝照舊全出（j1-social-browser、jh-browser 直接開頁）
ok(/kg\.entries\('chinese', kg\.view\(\)\)\.length\) L = kg\.only\(L, tOf, \{ subject: 'chinese' \}\)/.test(jh) && /KG\.entries\('social', KG\.view\(\)\)\.length\) L = KG\.only\(L, tOf, \{ subject: 'social' \}\)/.test(s7) && gr.includes("kg.only(items, function (Q) { return tOf(Q.id); }, { subject: 'math' })"), 'jh.js、s7.js、grade.html：沒帶 &t= 用 KidsGrades.only');
ok(/K\.list\(SUBJ, '', !TRK\)/.test(mm) && /K\.due\(SUBJ, '', !TRK\)/.test(mm), 'mindmap.js：沒帶 &t= 照島');

// 這包改過的檔都要能解析（12-04 曾把行尾註解插進 .filter( 中間，整頁壞掉）；html 抽 inline script
['mindmap/mindmap.js', 'chinese/reading.js', 'chinese/jh/jh.js', 'social7/s7.js', 'subjects.js', 'app.js', 'kids-mistakes.js', 'mistakes-hub.js'].forEach(f => { try { new vm.Script(read(f)); ok(true); } catch (x) { ok(false, f + ' 語法錯誤：' + x.message); } });
read('math/grade.html').replace(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g, (m, s) => { try { new vm.Script(s); ok(true); } catch (x) { ok(false, 'math/grade.html inline script 語法錯誤：' + x.message); } });

console.log(`mistakes-islands:${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
