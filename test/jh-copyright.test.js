// test/jh-copyright.test.js — 國中國文著作權自動檢查（JH_CHINESE_SPEC §7-2；JC-0）。內容包交件前要跑：node test/jh-copyright.test.js
// 有版權課文的全文不能進 repo：repo 裡沒有原文可比，所以用「形狀」擋（規則實作在 chinese/jh/check.js，這裡對全部的篇跑一次）：
//   #1 pd:false 的檔不准有 body／bh／notes　#2 原創短文以外每個字串 ≤ 80 中文字、合計 ≤ 3,000　#3 「」裡 ≤ 6 中文字（字詞表裡的詞除外）
//   #4 pd:true 要有 pdWhy＋src，現代作者卒年 ≤ 今年 − 51（古典朝代免）　#5 catalog 標待核對的單元 pd 一定 false
//   #6 chinese/jh 底下不准有 .txt／.docx／.pdf；test/fixtures 不准有中文超過 200 字的國文相關檔
//   另外：data/t 底下每個檔都要在 catalog 裡（不能有人丟一個沒登記的全文檔進來）、檔裡的中文字總量對配置合理（有版權的檔 ≤ 6,000 字含原創短文）
//   #7（選用）跟 repo 外的課本比對：node chinese/jh/check.js --against <檔>
'use strict';
const path = require('path');
const root = path.join(__dirname, '..'), CK = require(path.join(root, 'chinese', 'jh', 'check.js')), JC = require(path.join(root, 'chinese', 'jh', 'jh-core.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL jh-copyright:', m); } };
const cjk = s => (String(s).match(/[㐀-鿿豈-﫿]/g) || []).length;

const tids = CK.allTids();
ok(tids.length >= 1, '有資料檔：' + tids.join('、'));
tids.forEach(tid => {
  let t = null; try { t = CK.loadText(tid); } catch (e) { ok(false, tid + ' 執行失敗 ' + e.message); return; }
  const us = CK.unitsOf(tid);
  ok(t && t.id === tid, tid + '：檔名＝id');
  ok(us.length > 0, tid + '：在 catalog 裡');
  const E = CK.copyright(t, us);
  ok(!E.length, tid + '：著作權 #1～#5 ' + E.join(' | '));
  if (t.pd === false && us[0] && us[0].cfg !== 'S') ok(cjk(JSON.stringify(t)) <= 6000, tid + '：有版權的檔中文字總量 ≤ 6,000（含原創短文）：' + cjk(JSON.stringify(t)));
  if (t.pd === true) ok(JC.isPd(us[0].cfg) && !us.some(u => u.chk), tid + '：放全文的只能是公版配置（A／B／Z1）且不是待核對');
});
const F = CK.fileScan();
ok(!F.length, '著作權 #6 ' + F.join(' | '));
// catalog：待核對與有版權配置的單元，資料檔（如果有）一定 pd:false
JC.units(require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js'))).filter(u => u.chk || !JC.isPd(u.cfg)).forEach(u => {
  const t = tids.includes(u.tid) ? CK.loadText(u.tid) : null; if (t) ok(t.pd === false, u.id + '（' + u.cfg + (u.chk ? '、待核對' : '') + '）資料檔 pd:false');
});

console.log(`jh-copyright: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
