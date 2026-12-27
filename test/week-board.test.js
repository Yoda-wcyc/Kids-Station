// 家長頁「🗓️ 這一週」＋卡關偵測（12-10a）：node test/week-board.test.js
//   用模擬資料重現 12-07～12-09 那一週的三個「做完卻說沒做完」：英文 30/30 沒打勾、地理卡在 m2（比例尺）、財商沒按漫畫最後一格 → 三個都要被抓到；
//   正常做完的一週不准誤報；錯題本同一題錯 3 次以上（還沒畢業、最近 14 天內還錯過）要列出；7 格、各科答對率、錯最多的 3 個單元。
//   12-10f：①② 只報「現在還卡著」（那一段最後一天＝昨天，或前天〔昨天沒練〕）、今天不算、句子帶日期；③ 很久以前錯的不報（D 段）。
'use strict';
const path = require('path');
const KD = require(path.join(__dirname, '..', 'kids-daily.js'))._core, SM = require(path.join(__dirname, '..', 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL week-board:', m); } };
const TODAY = '261210', at = (d, h) => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6), (h || 12) - 8);   // 台北 h 點
const days = [6, 5, 4, 3, 2, 1, 0].map(i => KD.shift(TODAY, -i));   // 12/04～12/10
const add = (dd, d, code, n, okN) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', at(d) + i * 1000, code, i < (okN == null ? n : okN)); return dd; };
const rg = (R, d, sk, id, n, okN) => { R.d = R.d || {}; const D = R.d[d] = R.d[d] || {}; (D[sk] = D[sk] || {})[id] = [n, n, okN == null ? n : okN, [[at(d), at(d) + 6e5, n]]]; R.u = Object.assign(R.u || {}, { [id]: id.split(':')[1] }); return R; };
const NAMES = { 'geo|m2': '比例尺', 'geo|geo:m2': '比例尺', 'geo|m1': '方位', 'geo|geo:m1': '方位', 'math|g5a7': '線對稱圖形', 'math|mg:g5a7': '線對稱圖形', 'finance|fin:f1u2': '第 1 級第 2 單元' };
const name = (sk, id) => NAMES[sk + '|' + id] || id;
const KM = require(path.join(__dirname, '..', 'kids-mistakes.js'))._core;
// 一整天全部做完（五年級預設清單 12-08 起：英文 30〔單字 20、句型 5、片語 5〕、🧮 四則運算 5、閱讀 2、歷史 1、地理 1、英文閱讀 1、財商 1）
function fullDay(dd, d) {
  dd = add(dd, d, 'e', 30, 27); dd = add(dd, d, 'd', 20); dd = add(dd, d, 'j', 5); dd = add(dd, d, 'p', 5);
  if (d >= KD.OPS_FROM) { dd = add(dd, d, 'm', 5, 4); dd = add(dd, d, 'f', 5); } else { dd = add(dd, d, 'm', 20, 16); dd = add(dd, d, 'u', 10); dd = add(dd, d, 'f', 10); }   // 12/08 以前：乘法 10＋異分母 10
  dd = add(dd, d, 'v', 1); dd = add(dd, d, 'w', 1); dd = add(dd, d, 'b', 1); dd = add(dd, d, 'k', 1);
  dd = add(dd, d, 'g', 10, 9); dd = add(dd, d, 'h', 5, 5); dd = add(dd, d, 'i', 5, 5);
  return dd;
}
const reads = ds => { const zh = {}; ds.forEach((d, k) => { zh['zh1-' + String(2 * k + 1).padStart(2, '0')] = at(d, 9); zh['zh1-' + String(2 * k + 2).padStart(2, '0')] = at(d, 10); }); return zh; };
const hear20 = d => Array.from({ length: 20 }, (_, i) => ({ t: at(d, 19) + i * 1000, id: 'tb:x:li:s' + i, m: 'textbook', y: 'hear', ok: 1 }));

// ---------- A 正常做完的一週：不准誤報 ----------
{
  let dd = {}; days.forEach(d => { dd = fullDay(dd, d); }); dd = add(dd, TODAY, 'e', 20);   // 今天另外聽了 20 題（當時也記進英文，hearX 會扣）
  const R = {}; days.forEach((d, i) => rg(R, d, 'geo', i < 4 ? 'geo:m1' : 'geo:m3', 10, 9));   // 同一個單元連 4 天也沒關係：每天那一列都打勾了
  const mk = { math: { 'mg:g5a7-mid3': { c: 1, w: 2, t: at('261209'), u: at('261209'), p: { type: 'grade' } }, 'mg:g5a7-ang1': { d: 1, w: 5, t: 1, u: 2 } } };
  const o = { dd, log: hear20(TODAY), today: TODAY, dg: {}, done: { zh: reads(days) }, main: 'G5', range: R, mk, keMk: { 'w:a:en2zh': { c: 0, w: 2, t: 1, u: 1 } }, unitOf: KM.unitOf, name };
  const b = KD.weekBoard(o);
  ok(b.cells.length === 7 && b.cells.every(c => c.st === 'ok') && b.okDays === 7, '正常的一週：7 格都 ✓ ' + JSON.stringify(b.cells));
  ok(b.stuck.length === 0, '正常的一週：卡關清單是空的（沒有誤報） ' + JSON.stringify(b.stuck));
  const h = KD.weekBoardHtml(b);
  ok(!/wkStuck|可能卡住/.test(h) && /7 天完成 7 天/.test(h), '正常的一週：整塊「可能卡住了」不出現、完成 7 天');
  // 各科題數＋答對率
  const by = {}; b.subj.forEach(s => { by[s.k] = s; });
  ok(by.english.n === 230 && by.english.pct === Math.round((27 * 7 + 20) / 230 * 100) && by.math.n === 95 && by.math.pct === 80 && by.geo.pct === 90, '各科題數、答對率 ' + JSON.stringify(b.subj));
  // 跟每日學習紀錄同一套：每天的清單判定＝view() 那一行
  const v = KD.view(Object.assign({}, o, { ev: {} })), dc = KD.dayChecks(o, 7);
  ok(dc.every(x => { const r = v.rows.find(y => y.day === x.day); return r && r.check === KD.checkText(x.c); }), 'dayChecks 每一天＝每日學習紀錄那一行的清單');
  // 錯最多的 3 個單元（練習範圍裡有對錯的題）
  ok(b.top.length === 2 && b.top[0].id === 'geo:m1' && b.top[0].bad === 4 && b.top[0].name === '方位' && b.top[1].bad === 3, '錯最多的單元：方位 4 題、經緯度 3 題 ' + JSON.stringify(b.top));
}

// ---------- B 這一週的三個案例 ----------
{
  let dd = {}; const R = {};
  ['261204', '261205'].forEach(d => { dd = fullDay(dd, d); });
  // 英文 30/30：12/08、12/09 都做了 30 題（全是單字），句型、片語 0 → 「還要：句型 5 題、片語 5 題」連 2 天
  ['261208', '261209'].forEach(d => { dd = add(dd, d, 'e', 30, 28); dd = add(dd, d, 'd', 30); });
  // 地理卡在 m2：12/06～12/09 每天都在比例尺（12-08a 以前：一題一直錯，做完也不算）→ 那一列沒打勾
  ['261206', '261207', '261208', '261209'].forEach(d => { dd = add(dd, d, 'g', 10, 7); rg(R, d, 'geo', 'geo:m2', 10, 7); });
  // 財商沒按漫畫最後一格：12/08、12/09 測驗都及格（kids_fin_step f1u2＝'p'），但漫畫最後一格沒按 → 沒記 k
  ['261208', '261209'].forEach(d => { dd = add(dd, d, 'i', 5, 5); rg(R, d, 'finance', 'fin:f1u2', 5, 5); });
  const done = { zh: reads(['261204', '261205']), n: { f1: '1' } }, step = { f1u2: 'p' };
  const mk = { math: { 'mg:g5a7-mid3': { c: 0, w: 3, t: at('261209'), u: at('261209'), p: { type: 'grade' } }, 'mg:g5a7-peri2': { c: 2, w: 4, t: at('261127', 9), u: at('261209'), p: { type: 'grade' } }, 'mg:g5a7-ang1': { d: 1, w: 6, t: 1, u: 2 },
    'mg:g5a7-old1': { c: 1, w: 7, t: at('261126', 23), u: at('261209'), p: { type: 'grade' } } },   // old1：最近一次答錯在 14 天前（11/26）→ 不報
    geo: { 'm2-p05': { c: 1, w: 3, t: at('261205'), u: at('261206') }, 'm1-p01': { c: 0, w: 2, t: 1, u: 2 } } };
  const o = { dd, log: [], today: TODAY, dg: {}, done, main: 'G5', finNeed: KD.finNeed(done, step), range: R, mk, keMk: {}, unitOf: KM.unitOf, name };
  const b = KD.weekBoard(o), S = b.stuck, by = k => S.filter(s => s.key === k || s.sk === k);
  const en = S.find(s => s.key === 'e'), ge = S.find(s => s.key === 'g'), fi = S.find(s => s.key === 'k');
  ok(en && en.kind === 'need' && en.n === 2 && en.need === '句型 5 題、片語 5 題' && /英文連續 2 天（12\/08～12\/09）有作答/.test(en.text) && en.from === '261208' && en.to === '261209' && /句型、片語也要做到/.test(en.act), '① 英文 30/30 沒打勾：抓到「還要：句型 5 題、片語 5 題」連 2 天 ' + JSON.stringify(en));
  ok(ge && ge.kind === 'same' && ge.n === 4 && ge.unit === 'geo:m2' && /地理〈比例尺〉連續 4 天（12\/06～12\/09）都在同一個單元/.test(ge.text) && /陪他看一次〈比例尺〉的重點/.test(ge.act) && /🎯 每日目標/.test(ge.act), '② 地理卡在 m2：抓到〈比例尺〉連 4 天 ' + JSON.stringify(ge));
  ok(fi && fi.kind === 'need' && fi.n === 2 && /看完漫畫（最後一格按「看完了 ✓」）/.test(fi.need) && /漫畫最後一格有按「看完了 ✓」/.test(fi.act), '③ 財商沒按漫畫最後一格：抓到 ' + JSON.stringify(fi));
  ok(by('finance').filter(s => s.kind === 'same').length === 0, '財商同一單元也連了 2 天，但已經用「還要」那條報過：不重複列');
  const m = S.filter(s => s.kind === 'mk');
  ok(m.length === 2 && m[0].sk === 'math' && m[0].unit === 'g5a7' && m[0].n === 2 && /數學〈線對稱圖形〉錯題本有 2 題，同一題回到錯題本之後又錯了 3 次以上、最近 14 天內還錯過、還沒畢業/.test(m[0].text) && m[1].sk === 'geo' && m[1].n === 1 && /地理〈比例尺〉/.test(m[1].text), '錯題本：同一題錯 ≥3 次、還沒畢業、14 天內錯過（畢業的、錯 2 次的、11/26 以前錯的不算） ' + JSON.stringify(m));
  ok(b.cells.map(c => c.st).join() === 'ok,ok,miss,miss,miss,miss,today', '7 格：12/04、12/05 完成，12/06～12/09 沒完成，今天還在做 ' + b.cells.map(c => c.st));
  const h = KD.weekBoardHtml(b);
  ok(/id="wkCard"/.test(h) && /⚠️ 可能卡住了/.test(h) && (h.match(/<li data-kind=/g) || []).length === 5 && /每日清單（7 天完成 2 天）/.test(h) && /id="wkAcc"/.test(h) && /id="wkTop"/.test(h) && /地理〈比例尺〉錯 12 題/.test(h), '畫面：卡關 5 項、7 格、各科、錯最多的單元');
  ok(!/<script/i.test(h) && KD.weekBoardHtml(Object.assign({}, b, { stuck: [{ kind: 'x', text: '<b>x', act: '"y' }] })).includes('&lt;b&gt;x'), '名稱、句子都有跳脫');
  // 今天還沒過完：英文只有今天＋昨天 30/30 → 「還要」只算昨天 1 天，不報
  let d2 = {}; ['261209', '261210'].forEach(d => { d2 = add(d2, d, 'e', 30); d2 = add(d2, d, 'd', 30); });
  { // 第一天用：以前的日子留空，不說沒練習
    const nw = KD.weekBoard({ dd: add({}, TODAY, 'e', 1), log: [], today: TODAY, dg: {}, done: {}, main: 'G5', range: {}, mk: {}, keMk: {} });
    ok(nw.cells.map(c => c.st).join() === 'pre,pre,pre,pre,pre,pre,today' && (KD.weekBoardHtml(nw).match(/<small>\d+\/\d+<\/small>/g) || []).length === 1, '第一天用的帳號：前六天留空 ' + nw.cells.map(c => c.st)); }
  ok(!KD.weekBoard({ dd: d2, log: [], today: TODAY, dg: {}, done: {}, main: 'G5', range: {}, mk: {}, keMk: {} }).stuck.length, '今天還沒過完：不算進「連 2 天」');
  // 同一單元連 2 天（不到 3 天）不報；中間有一天換了單元就重算
  const R2 = {}; let d3 = {}; ['261207', '261209', '261210'].forEach(d => { rg(R2, d, 'geo', 'geo:m2', 10, 5); d3 = add(d3, d, 'g', 10, 5); }); rg(R2, '261208', 'geo', 'geo:m4', 10, 5); d3 = add(d3, '261208', 'g', 10, 5);
  ok(!KD.weekBoard({ dd: d3, log: [], today: TODAY, dg: {}, done: {}, main: 'G5', range: R2, mk: {}, keMk: {} }).stuck.length, '同一單元連 2 天（中間換過單元）：不報');
  // 家長把地理填 0（清單沒有地理那一列）：不報地理
  const dg0 = KD.setGoal({}, '261201', KD.GOAL_DEF.slice(0, 8).concat([0], KD.GOAL_DEF.slice(9), [1]));
  ok(!KD.weekBoard(Object.assign({}, o, { dg: dg0 })).stuck.some(s => s.key === 'g'), '地理目標 0（清單不列）：不報地理');
  // 國一主年級：清單沒有地理、財商 → 不報；英文列叫國一英文
  const j1 = KD.weekBoard(Object.assign({}, o, { main: 'J1', mk: {} })).stuck;
  ok(!j1.some(s => s.key === 'g' || s.key === 'k'), '國一主年級：清單沒有地理、財商，不報 ' + JSON.stringify(j1.map(s => s.key)));
}
// ---------- D 12-10f 只報現在還卡著的（今天 12/10） ----------
{
  const wb = (dd, R, mk, keMk) => KD.weekBoard({ dd, log: [], today: TODAY, dg: {}, done: {}, main: 'G5', range: R || {}, mk: mk || {}, keMk: keMk || {}, unitOf: KM.unitOf, name }).stuck;
  const en30 = (dd, d) => add(add(dd, d, 'e', 30), d, 'd', 30), geoM2 = (dd, R, d) => { rg(R, d, 'geo', 'geo:m2', 10, 7); return add(dd, d, 'g', 10, 7); };
  // ② 早就解決的不報：11/30、12/01 英文 30/30 沒打勾，12/02～12/09 每天都做完（舊版往回看 13 天 → 誤報）
  let d1 = {}; ['261130', '261201'].forEach(d => { d1 = en30(d1, d); }); for (let i = 0; i < 8; i++) d1 = fullDay(d1, KD.shift('261202', i));
  ok(!wb(d1).some(s => s.key === 'e'), '② 11/30～12/01 的「還要」早就解決了（12/02 起天天做完）：不報 ' + JSON.stringify(wb(d1)));
  // ② 昨天沒練英文＝容許跳一天：12/07、12/08 卡著、12/09 沒練 → 報「12/07～12/08」
  let d2 = {}; ['261207', '261208'].forEach(d => { d2 = en30(d2, d); });
  const s2 = wb(d2).find(s => s.key === 'e');
  ok(s2 && s2.n === 2 && s2.from === '261207' && s2.to === '261208' && /英文連續 2 天（12\/07～12\/08）有作答/.test(s2.text), '② 昨天沒練（跳一天）：報 12/07～12/08 ' + JSON.stringify(s2));
  // ② 跳兩天就不算：12/06、12/07 卡著、12/08、12/09 都沒練 → 不報
  let d3 = {}; ['261206', '261207'].forEach(d => { d3 = en30(d3, d); });
  ok(!wb(d3).length, '② 最後卡的那天是 3 天前（12/07）：不報 ' + JSON.stringify(wb(d3)));
  // ② 昨天有練、已經做完（打勾）：前面再卡也不報
  let d4 = {}; ['261207', '261208'].forEach(d => { d4 = en30(d4, d); }); d4 = fullDay(d4, '261209');
  ok(!wb(d4).some(s => s.key === 'e'), '② 昨天做完了：12/07～12/08 那段不報');
  // ① 今天不算：12/08、12/09、12/10 都在比例尺 → 只算 2 天，不報（舊版把今天算進去 → 3 天、報）
  let R5 = {}, d5 = {}; ['261208', '261209', '261210'].forEach(d => { d5 = geoM2(d5, R5, d); });
  ok(!wb(d5, R5).some(s => s.key === 'g'), '① 今天還沒過完不算：12/08～12/10 只算 2 天，不報 ' + JSON.stringify(wb(d5, R5)));
  // ① 昨天沒練地理＝容許跳一天：12/06～12/08 比例尺、12/09 沒練 → 報「12/06～12/08」
  let R6 = {}, d6 = {}; ['261206', '261207', '261208'].forEach(d => { d6 = geoM2(d6, R6, d); });
  const s6 = wb(d6, R6).find(s => s.key === 'g');
  ok(s6 && s6.n === 3 && s6.from === '261206' && s6.to === '261208' && /地理〈比例尺〉連續 3 天（12\/06～12\/08）都在同一個單元/.test(s6.text), '① 昨天沒練（跳一天）：報 12/06～12/08 ' + JSON.stringify(s6));
  // ① 跳兩天就不算：12/05～12/07 比例尺、12/08、12/09 沒練
  let R7 = {}, d7 = {}; ['261205', '261206', '261207'].forEach(d => { d7 = geoM2(d7, R7, d); });
  ok(!wb(d7, R7).some(s => s.key === 'g'), '① 最後卡的那天是 3 天前：不報');
  // ③ 只看最近 14 天（11/27～12/10）內還錯過的：英文 ke_mistakes 也一樣
  const keMk = { 'q:new': { c: 0, w: 3, t: at('261126', 24) + 6e4, u: 1 }, 'q:old': { c: 0, w: 9, t: at('261126', 23), u: 1 }, 'q:bad': { c: 0, w: 5, t: 'x', u: 1 }, 'q:gone': { d: 1, w: 4, t: at('261209'), u: 1 } };
  const s8 = wb({}, {}, { math: { 'mg:g5a7-a': { c: 0, w: 3, t: at('261126', 22), u: at('261209'), p: { type: 'grade' } } } }, keMk);
  ok(s8.length === 1 && s8[0].sk === 'english' && s8[0].n === 1, '③ 14 天內錯過才報（11/27 00:01 算、11/26 23:00 不算、t 壞掉不算、畢業的不算） ' + JSON.stringify(s8));
  ok(KD.mkStuck({ math: { a: { c: 0, w: 3, t: 1 } } }, {}, null).length === 1, '③ mkStuck 沒給 since＝照舊只看次數');
}
// ---------- C 壞資料不丟例外 ----------
{
  let threw = false; try { KD.weekBoardHtml(KD.weekBoard({ dd: null, log: null, today: TODAY, dg: null, done: null, main: 'G5', range: { d: { 261210: { geo: { x: 'bad' } } } }, mk: { math: { a: null } }, keMk: [] })); } catch (e) { threw = e; }
  ok(!threw, '壞資料不丟例外 ' + threw);
}
console.log(`week-board: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
