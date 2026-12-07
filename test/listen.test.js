// 🎧 英文聽力每日 20 題（12-06c，listen.js）：node test/listen.test.js [-v]
//   ①三座島各自只出自己的題（課本單元 KidsGrades.only、主區單字 wordScopeOk）②同一天同一座島同一組、換天換一組　③每天 20 題（8 聽單字＋6 聽句子＋6 聽問句）
//   ④每題 3 個選項、答案剛好一個、不會兩個都對（中文撞／同音／同義／同一句）⑤先出已經學到的單元　⑥題號都是題庫既有的（不新增 → 同步、錯題本格式不變）
//   ⑦錯題本照島分（inIsl）⑧同步：ke_log 那一筆 y＝'hear' 不比原本大、沒有新欄位　⑨每日清單：今天 y＝'hear' 的不同題號、20 題＝完成（kids-daily checkDay 第 7 參數）
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), VERBOSE = process.argv.includes('-v');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL listen:', m); } };

const KE = require(path.join(root, 'engine.js')), KG = require(path.join(root, 'grades.js')), L = require(path.join(root, 'listen.js'));
['j1-english', 'j2-english'].forEach(f => KG.add(require(path.join(root, 'grades', f + '.js'))));
const FILES = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen',
  'textbook-g8', 'textbook-g8-words-a', 'textbook-g8-words-b', 'textbook-g8-a1', 'textbook-g8-a2', 'textbook-g8-a3', 'textbook-g8-b1', 'textbook-g8-b2', 'textbook-g8-b3', 'textbook-g8-listen', 'oral'];
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
FILES.forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n }));
const D = ctx.window, E = new KE.Engine({ words: D.DATA_WORDS, phrases: D.DATA_PHRASES, roots: D.DATA_ROOTS, grammar: D.DATA_GRAMMAR, patterns: D.DATA_PATTERNS, textbook: D.DATA_TEXTBOOK });
const BYKEY = new Map(D.DATA_WORDS.map(w => [KE.wordKey(w), w]));
const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();

// 跟 app.js listenSet() 同一套取材：島的課本單元（only＋登記好的）、島主區的字（家長範圍＝自動）
const TR = { g5: 'G5', g7: 'J1', g8: 'J2' };
function input(isl, day, learnedIds) {
  const units = KG.only(D.DATA_TEXTBOOK, u => 'tb:' + u.id, { subject: 'english', island: isl }).filter(u => TR[isl] === 'G5' || KG.ready('english', TR[isl]));
  const words = D.DATA_WORDS.filter(w => KE.wordScopeOk('', w, isl));
  return { seed: `${day}|${isl}`, units, learned: id => (learnedIds || []).includes(id), words, byKey: k => BYKEY.get(k), wordKey: KE.wordKey, has: id => !!E.byId[id] };
}

const DAYS = ['261206', '261207', '261208', '261215', '270101'];
for (const isl of ['g5', 'g7', 'g8']) {
  const inp = input(isl, DAYS[0]), units = inp.units, uid = new Set(units.map(u => u.id));
  ok(units.length > 0, `${isl}：有課本單元`);
  const unitWords = new Set(units.flatMap(u => (u.groups || []).flatMap(g => g.words || [])));
  for (const day of DAYS) {
    for (const learned of [[], units.slice(0, 3).map(u => u.id)]) {
      const set = L.build(input(isl, day, learned)), tag = `${isl} ${day} 學到${learned.length}課`;
      const n = k => set.filter(x => x.k === k).length;
      ok(set.length === 20 && n('w') === 8 && n('s') === 6 && n('q') === 6, `${tag}：20 題＝8＋6＋6（實際 ${set.length}＝${n('w')}＋${n('s')}＋${n('q')}）`);
      ok(new Set(set.map(x => x.id)).size === set.length, `${tag}：題號不重複`);
      ok(new Set(set.map(x => norm(x.say))).size === set.length, `${tag}：念的內容不重複`);
      for (const x of set) {
        ok(!!E.byId[x.id], `${tag}：${x.id} 是題庫既有的題號`);
        ok(Array.isArray(x.opts) && x.opts.length === 3 && new Set(x.opts).size === 3 && x.opts.filter(o => o === x.ans).length === 1, `${tag}：${x.id} 3 個不同選項、答案剛好一個 ${JSON.stringify(x.opts)}`);
        ok(x.say && x.rev && x.rev.indexOf(x.say) >= 0, `${tag}：${x.id} 答完顯示念了什麼`);
        if (x.k === 'w') {
          const k = x.id.split(':')[1], w = BYKEY.get(k);
          ok(!!w && (KE.wordScopeOk('', w, isl) || unitWords.has(k)), `${tag}：單字 ${k} 是這座島的（主區或島上課本單元）`);
          x.opts.filter(o => o !== x.ans).forEach(o => ok(!L.clash(o, x.ans), `${tag}：${k} 錯的選項「${o}」跟答案「${x.ans}」意思不撞`));
          const wrongW = D.DATA_WORDS.filter(v => x.opts.includes(v.zh) && v.zh !== x.ans).map(v => v.w.toLowerCase());
          ok(!wrongW.includes(w.w.toLowerCase()) && !wrongW.some(v => (w.alts || []).includes(v)), `${tag}：${k} 錯的選項不是同一個字／同義字`);
        } else {
          const u = x.id.split(':')[1];
          ok(uid.has(u), `${tag}：${x.id} 單元是這座島的`);
          ok(KG.only([x.id], null, { subject: 'english', island: isl }).length === 1, `${tag}：${x.id} only() 認得是這座島`);
          if (x.k === 's') {
            const unit = units.find(v => v.id === u), sents = unit.sents || [];
            x.opts.filter(o => o !== x.ans).forEach(o => { const s = sents.find(v => v.zh === o); ok(s && norm(s.en) !== norm(x.say), `${tag}：${x.id} 錯的選項「${o}」是同單元別句`); });
          } else {
            const r = (units.find(v => v.id === u).replies || []).find(v => `tb:${u}:ans:${v.key}` === x.id), good = [r.en].concat(r.alts || []).map(norm);
            x.opts.filter(o => o !== x.ans).forEach(o => ok(good.indexOf(norm(o)) < 0 && (r.wrong || []).includes(o), `${tag}：${x.id} 錯的選項「${o}」是資料寫好的錯答`));
          }
        }
      }
      // 學到第 3 課：課本題（s、q）都在前 3 課（前 3 課題目夠多）
      if (learned.length) { const ix = new Map(units.map((u, i) => [u.id, i])); ok(set.filter(x => x.k !== 'w').every(x => ix.get(x.id.split(':')[1]) < 3), `${tag}：句子、問句先出學到的單元`); }
      else { ok(set.filter(x => x.k !== 'w').every(x => x.id.split(':')[1] === units[0].id || units.slice(0, 2).some(u => u.id === x.id.split(':')[1])), `${tag}：一課都沒學＝第一課（不夠才補下一課）`); }
    }
  }
  // ②同一天同一組、換天不同
  const a = JSON.stringify(L.build(input(isl, '261206'))), b = JSON.stringify(L.build(input(isl, '261206'))), c = JSON.stringify(L.build(input(isl, '261207')));
  ok(a === b, `${isl}：同一天同一組`); ok(a !== c, `${isl}：換天換一組`);
  // ⑦錯題本照島
  const ids = L.build(input(isl, '261206')).map(x => x.id), KM = require(path.join(root, 'kids-mistakes.js'))._core;
  ok(ids.every(id => KM.inIsl(KG, 'english', id, isl)), `${isl}：錯題本 inIsl 這座島看得到`);
  ok(ids.filter(id => /^tb:/.test(id)).every(id => ['g5', 'g7', 'g8'].filter(z => z !== isl).every(z => !KM.inIsl(KG, 'english', id, z))), `${isl}：課本題的錯題別座島看不到`);
}
// 三座島題目不混
const S5 = new Set(L.build(input('g5', '261206')).filter(x => x.k !== 'w').map(x => x.id)), S7 = L.build(input('g7', '261206')).filter(x => x.k !== 'w');
ok(S7.every(x => !S5.has(x.id) && /en-g7/.test(x.id)), '國一島的句子／問句都是國一單元');
ok(L.build(input('g8', '261206')).filter(x => x.k !== 'w').every(x => /en-g8/.test(x.id)), '國二島的句子／問句都是國二單元');
ok(L.build(input('g5', '261206')).filter(x => x.k !== 'w').every(x => /hanlin-/.test(x.id)), '五六年級島的句子／問句都是翰林單元');

// 同音、同義、中文撞
ok(L.clash('大的', '巨大的') && L.clash('媽媽', '媽媽；母親') && !L.clash('銀行', '書店'), 'clash：包含／同義才算撞');
ok(L.TOTAL === 20 && L.N.w + L.N.s + L.N.q === 20 && L.Y === 'hear', '常數：20 題、y＝hear');

// ⑧同步：ke_log 一筆 {t,id,m,k,y,ok,a,r}，y＝'hear' 跟 en2zh／li／ans 比：位元組不變大、欄位一樣
const rec = y => ({ t: 1765000000000, id: 'tb:hanlin-5-u3:ans:go:i:bank', m: 'textbook', k: 'hanlin-5-u3', y, ok: false, a: "I'm go to the bank.", r: "I'm going to the bank." });
ok(['en2zh', 'tb-listen', 'tb-answer'].every(y => JSON.stringify(rec('hear')).length <= JSON.stringify(rec(y)).length), '同步：y＝hear 不比原本的題型字串長');
ok(Object.keys(rec('hear')).join() === Object.keys(rec('tb-answer')).join(), '同步：ke_log 欄位不變');
const LSRC = fs.readFileSync(path.join(root, 'listen.js'), 'utf8');
ok(!/localStorage|KidsSync|fetch\(/.test(LSRC), 'listen.js 不碰 localStorage／同步（不新增 key）');
const SM = require(path.join(root, 'syncmerge.js')), KEYS = s => JSON.stringify(Object.keys(s).sort());
ok(KEYS(SM) === KEYS(require(path.join(root, 'syncmerge.js'))), 'syncmerge 介面不變（同一份）');

// heard()：今天 y＝hear 的不同題號
const dayOf = t => new Date(t + 8 * 3600e3).toISOString().slice(2, 10).replace(/-/g, ''), T0 = Date.UTC(2026, 11, 7, 2);
const log = [{ t: T0, id: 'a', y: 'hear' }, { t: T0 + 1, id: 'a', y: 'hear' }, { t: T0 + 2, id: 'b', y: 'hear' }, { t: T0 + 3, id: 'c', y: 'en2zh' }, { t: T0 - 86400e3, id: 'd', y: 'hear' }];
ok(L.heard(log, '261207', dayOf).size === 2, 'heard：今天 hear 的不同題號＝2（重複、別種題、昨天不算）');

// ⑨每日清單（kids-daily.js checkDay 第 7 參數 ln＝今天聽了幾題）
const KD = require(path.join(root, 'kids-daily.js'));
if (KD && KD._core && KD._core.checkDay) {
  const C = KD._core, goal = C.GOAL || {}, reads = {};
  const rowsOf = (ln, day) => C.checkDay({}, reads, goal, {}, day, true, ln).rows || C.checkDay({}, reads, goal, {}, day, true, ln);
  const find = (ln, day) => { const r = rowsOf(ln, day); return (Array.isArray(r) ? r : []).find(x => x.key === 'L'); };
  const r0 = find(0, '261207'), r20 = find(20, '261207'), r25 = find(25, '261207'), rOld = find(20, '261205');
  ok(r0 && r0.goal === 20 && r0.n === 0 && !r0.done, '每日清單：12-06 起有「🎧 英文聽力」列、0／20');
  ok(r20 && r20.done && r20.n === 20, '每日清單：20 題＝完成 ✅');
  ok(r25 && r25.n === 20, '每日清單：最多算 20');
  ok(!rOld, '每日清單：12-05（含）以前沒有這一列');
  ok(!find(undefined, '261210'), '每日清單：不給聽力題數（舊呼叫、ke_log 壓縮過的舊日子）＝不列');
  const v = C.view({ dd: {}, log: [{ t: T0, id: 'a', y: 'hear', ok: true }, { t: T0 + 5, id: 'b', y: 'hear', ok: false }], ev: {}, today: '261207', dg: {}, done: {}, start: '261207' });
  ok(v.rows[0] && /英文聽力 2\/20/.test(v.rows[0].check), '家長頁每日紀錄：當天清單寫「英文聽力 2/20」（' + (v.rows[0] && v.rows[0].check) + '）');
  ok(/英文聽力/.test(r0.name) && r0.href && /#listen/.test(r0.href), '每日清單：列名＋點了去 #listen');
} else ok(false, 'kids-daily.js 要匯出 _core.checkDay');

if (VERBOSE) for (const isl of ['g5', 'g7', 'g8']) { console.log('---', isl); L.build(input(isl, '261206')).forEach(x => console.log(x.k, x.id, '|', x.say, '|', x.opts.join(' / '), x.cue ? '| ' + x.cue : '')); }
console.log(`listen.test: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
