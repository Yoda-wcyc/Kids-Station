// parent-jh.test.js — 主年級是國中時的家長頁（12-04e FIXP 七項之 1、2、3）：node test/parent-jh.test.js
//   1 本週學習摘要（assistant-core strict）：科目表、建議今天做只列主年級那座島做好的科和單元；五六年級不變
//   2 每日目標表單：國中主年級不顯示歷史漫畫、地理、財商（hidden 值不動）、說明不提
//   3 國中主年級：這週報告、每日紀錄、學習摘要的「國語」→「國文」
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL parent-jh:', m); } };
const KG = require(path.join(root, 'grades.js'));   // 掛到 globalThis.KidsGrades（kids-daily、assistant-core 都讀這個）
['j1-math', 'j1-english', 'j2-english', 'j1-chinese', 'j2-chinese', 'j1-social', 'j1-science'].forEach(n => KG.add(require(path.join(root, 'grades', n + '.js'))));   // 有的登記檔在 Node 掛不到 globalThis（用 this），直接 add（重複的 add 會略過）
const SM = require(path.join(root, 'syncmerge.js')), KD = require(path.join(root, 'kids-daily.js'))._core;
const KE = require(path.join(root, 'engine.js')), KA = require(path.join(root, 'assistant-core.js'));
const ctxD = { window: {} }; vm.createContext(ctxD);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook'].forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctxD));
const W = ctxD.window;
const DATA = { textbook: W.DATA_TEXTBOOK, words: W.DATA_WORDS, phrases: W.DATA_PHRASES, roots: W.DATA_ROOTS, grammar: W.DATA_GRAMMAR, patterns: W.DATA_PATTERNS, KE, zhCatalog: require(path.join(root, 'chinese', 'data', 'catalog.js')) };
const NOW = Date.parse('2026-12-04T04:00:00Z'), DAY = 864e5;
const mkE = t => ({ c: 0, w: 1, t, u: t, p: { s: '題' } });

ok(KG.TRACKS.join() === 'G5,J1,J2' && KG.ready('chinese', 'J2') && KG.ready('english', 'J2') && !KG.ready('math', 'J2') && KG.ready('math', 'J1'), '前提：國二線開、國二只有國文英文、國一有數學');

// ---------- 1＋3 本週學習摘要 ----------
const offOf = () => { const off = []; KG.TRACKS.forEach(t => KA.SUBJ.forEach(s => { if (t !== 'G5' && !KG.ready(s.k, t)) off.push(s.k + ':' + t); })); return off; };   // 同 assistant-ui grade()
const mk = { chinese: { 'jc:kh-g8a-u1:p01': mkE(NOW), 'jc:kh-g8a-u3:p02': mkE(NOW - 1), 'jc:kh-g8a-u4:p03': mkE(NOW - 2), 'jc:hl-g7a-u1:p01': mkE(NOW - 3), 'zh001-1': mkE(NOW - 4) } };
const snap = grade => ({ now: NOW, data: DATA, ctx: {}, mk, keMk: {}, seen: {}, daily: null, rand: () => 0.5, grade });
const sum = grade => { const r = KA.analyze(snap(grade)); return { r, P: KA.parentSummary(r) }; };
{
  const { r, P } = sum({ view: 'J2', off: offOf(), only: true }), txt = JSON.stringify(P);
  ok(P.rows.map(x => x.k).join() === 'chinese,english', '國二主年級：摘要科目表只列國文、英文 ' + P.rows.map(x => x.k).join());
  ok(P.rows[0].name === '國文' && !/國語/.test(txt), '國二主年級：國語一律寫國文 ' + P.rows[0].name);
  ok(r.tasks.every(t => /^(chinese|english)$/.test(t.k)) && r.next.every(t => /^(chinese|english)$/.test(t.k)), '國二主年級：建議、下一步只有國文英文 ' + r.tasks.map(t => t.k + ':' + t.title).join(' / '));
  ok(!/天平|臺灣的位置|閱讀素養 300 篇/.test(txt), '國二主年級：不推別座島的單元（天平、臺灣的位置、國語閱讀）');
  const zh = r.weak.find(w => w.k === 'chinese');
  ok(zh && zh.n === 3 && /^國文・/.test(zh.title), '國二主年級：國文弱點只算國二的 jc 錯題、標題國文 ' + JSON.stringify(zh && [zh.title, zh.n]));
}
{
  const { P } = sum({ view: 'J1', off: offOf(), only: true });
  ok(P.rows.map(x => x.k).join() === 'chinese,math,social,science,english' && P.rows[0].name === '國文', '國一主年級：國文、數學、社會、自然、英文（沒有 AI） ' + P.rows.map(x => x.k).join());
  ok(!/天平|臺灣的位置/.test(JSON.stringify(P.advice)), '國一主年級：不推五六年級的天平、社會 ' + P.advice.join(' / '));
}
{
  const g5 = sum({ view: 'G5', off: offOf(), only: true }).P, none = sum(undefined).P, child = sum({ view: 'J2', off: offOf() }).P;
  ok(g5.rows.length === 6 && g5.rows[0].name === '國語' && JSON.stringify(g5) === JSON.stringify(none), '五六年級主年級：摘要跟以前一樣（6 科、國語）');
  ok(child.rows.length === 6 && child.rows[0].name === '國語', '孩子首頁（沒有 only）：行為不變');
}

// ---------- 3 這週報告、每日紀錄 ----------
const today = SM.ddDay(NOW), at = k => NOW - k * DAY;
let d = {}; const add = (k, code, right, n) => { for (let i = 0; i < n; i++) d = SM.ddAdd(d, 'iPad', at(k), code, right); };
add(0, 'e', true, 5); add(1, 'c', true, 4); add(1, 'l', true, 3); add(9, 'm', true, 4); add(2, 's', true, 2);
const wk = main => { const v = KD.view({ dd: d, today, ev: {}, main }); return { v, w: KD.week(v, today, main) }; };
{
  const { v, w } = wk('J2'), h = KD.weekHtml(w, null);
  ok(w.subj.map(s => s.k).join() === 'english,chinese', '國二主年級：這週報告各科表只列國二島有的科（沒有數學、社會） ' + w.subj.map(s => s.k).join());
  ok(w.subj[1].name === '國文' && !/國語/.test(h) && !/其中國文/.test(h), '國二主年級：這週報告寫國文，不再「國文（其中國文）」 ' + h.slice(-400));
  ok(KD.cardHtml(v, today).match(/國文 4 題/) && !/國語 4 題/.test(KD.cardHtml(v, today)), '國二主年級：每日學習紀錄也寫國文');
}
{
  const { w } = wk('J1');
  ok(w.subj.map(s => s.k).join() === 'english,math,chinese,social' && w.subj[2].name === '國文', '國一主年級：數學、社會照列，國語寫國文 ' + w.subj.map(s => s.name).join());
}
{
  const { v, w } = wk('G5'), h = KD.weekHtml(w, null), w0 = KD.week(KD.view({ dd: d, today, ev: {} }), today);
  ok(w.subj.map(s => s.name).join() === '英文,數學,國語,社會' && /（其中國文 3 題）/.test(h) && /國語「想一想」/.test(h) && JSON.stringify(w) === JSON.stringify(w0), '五六年級主年級：這週報告不變（國語、其中國文）');
  ok(/國語 4 題（其中國文 3 題）/.test(KD.cardHtml(v, today)), '五六年級主年級：每日紀錄不變');
}

// ---------- 2 每日目標表單 ----------
const GJ = KD.GOAL_J1.slice(0, 7).concat([2, 3], KD.GOAL_J1.slice(9, 11), [4]);   // 歷史 2、地理 3、財商 4：國中表單要原樣留在 hidden
['J1', 'J2'].forEach(t => {
  const f = KD.goalForm(GJ, true, t);
  ok(/<input id="dgH" type="hidden" value="2">/.test(f) && /<input id="dgG" type="hidden" value="3">/.test(f) && /<input id="dgK" type="hidden" value="4">/.test(f), t + ' 主年級：歷史、地理、財商改成隱藏，存的值不動');
  ok(!/歷史|地理|財商|漫畫|小小巴菲特/.test(f), t + ' 主年級：表單和說明都不提歷史、地理、財商 ' + (f.match(/.{0,20}(歷史|地理|財商|漫畫).{0,20}/g) || []).join(' | '));
  ok(['dgE', 'dgW', 'dgJ', 'dgP', 'dgM', 'dgU', 'dgF', 'dgR', 'dgH', 'dgG', 'dgB', 'dgK', 'dgSave'].every(id => f.includes('id="' + id + '"')), t + ' 主年級：bind() 要的 id 都在');
});
{ const f = KD.goalForm(KD.GOAL_DEF.concat(1), true); ok(/id="dgH" type="number"/.test(f) && /id="dgG" type="number"/.test(f) && /id="dgK" type="number"/.test(f) && /歷史 1 話、地理 1 組/.test(f) && f.includes('財商＝💰 小小巴菲特'), '五六年級表單不變'); }

console.log(`parent-jh: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
