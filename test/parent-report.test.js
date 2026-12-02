// parent-report.test.js — 家長區「📊 這週報告」（kids-daily.js week／learnedWeek／weekHtml，2026-12-02）：node test/parent-report.test.js
'use strict';
const path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), KD = require(path.join(root, 'kids-daily.js'))._core;
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
const NOW = Date.UTC(2026, 11, 2, 4), DAY = 864e5, today = SM.ddDay(NOW), at = k => NOW - k * DAY;
const add = (dd, k, code, right, times) => { for (let i = 0; i < times; i++) dd = SM.ddAdd(dd, 'iPad', at(k), code, right); return dd; };

let d = {};
// 這 7 天：今天英文 3 對 2 錯、昨天數學 4 對、前天國語 1 錯、3 天前空、4 天前只做舊題（r）
d = add(d, 0, 'e', true, 3); d = add(d, 0, 'e', false, 2); d = add(d, 1, 'm', true, 4); d = add(d, 2, 'c', false, 1); d = add(d, 4, 'r', true, 2);
// 再前 7 天：8 天前英文 10 題（2 錯）
d = add(d, 8, 'e', true, 8); d = add(d, 8, 'e', false, 2);
const v = KD.view({ dd: d, today, ev: {} }), w = KD.week(v, today);
ok(w.bars.length === 7 && w.bars[6].day === today && w.bars[6].n === 5 && w.bars[5].n === 4 && w.bars[3].n === 0, 'bars: 7 天、今天 5 題、昨天 4 題 ' + JSON.stringify(w.bars));
ok(w.days === 4 && w.prevDays === 1, '練習天數 4（含只做舊題那天）、前 7 天 1 ' + w.days + '/' + w.prevDays);
ok(w.streak === 3, '連續 3 天（今天、昨天、前天；3 天前斷）' + w.streak);
ok(w.n === 10 && w.prevN === 10 && w.bad === 3 && w.prevBad === 2, '題數 10 vs 10、答錯 3 vs 2 ' + JSON.stringify([w.n, w.prevN, w.bad, w.prevBad]));
const by = {}; w.subj.forEach(s => { by[s.k] = s; });
ok(by.english.n === 5 && by.english.bad === 2 && by.english.prevN === 10 && by.math.n === 4 && by.math.bad === 0 && by.chinese.bad === 1 && !by.social, '各科題數、答錯、前 7 天 ' + JSON.stringify(w.subj));
// 今天還沒練：連續從昨天數
const w2 = KD.week(KD.view({ dd: add({}, 1, 'e', true, 1), today, ev: {} }), today);
ok(w2.streak === 1 && w2.days === 1, '今天還沒練 → 從昨天數連續 1 天');
// 學會了：ke_learned 的 at
const L = { a: { at: new Date(at(0)).toISOString() }, b: { at: new Date(at(6)).toISOString() }, c: { at: new Date(at(9)).toISOString() }, d: { removedAt: new Date(at(1)).toISOString() } };
const lw = KD.learnedWeek(L, today, SM.ddDay);
ok(lw.n === 2 && lw.prev === 1, '學會了：這 7 天 2 個、前 7 天 1 個（取消的不算）' + JSON.stringify(lw));
const h = KD.weekHtml(w, lw);
ok(/練習了 <b>4<\/b> 天/.test(h) && /連續練習 <b>3<\/b> 天/.test(h) && /一共做了 <b>10<\/b> 題，比再前 7 天一樣多/.test(h) && /答錯 <b>3<\/b> 題/.test(h) && /英文學會了 <b>2<\/b> 個（再前 7 天 1 個）/.test(h), '白話句子 ' + h.slice(0, 300));
ok(!/正確率|%|樣本|指標/.test(h.replace(/style="[^"]*"/g, '')), '沒有術語、百分比');
ok(/目前兩週還沒有紀錄|最近兩週還沒有紀錄/.test(KD.weekHtml(KD.week({ rows: [] }, today), { n: 0, prev: 0 })), '沒紀錄 → 一句說明');
console.log('parent-report: ' + n + ' checks passed');
