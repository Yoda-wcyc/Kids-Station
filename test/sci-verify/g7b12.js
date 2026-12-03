/* test/sci-verify/g7b12.js — S-C6：植物檢索表每張卡只走得到一個終點（走法、檢查項目見 g7b9.js 的 keyCheck）。
   TRUTH＝這裡獨立寫的真實歸類（依國教院課綱 Gc-Ⅳ-1 的植物分類；物種見 TaiCOL，資料檔 src 有列）；FEAT＝每個問題「是／否」對應的卡片特徵字。
   另外驗 figtap：pin id 不重複、正解 pin 存在、pin 之間不重疊（圓心距離 ≥ 兩個半徑＋觸控寬容）。 */
'use strict';
const path = require('path');
const HV = require('./_harness.js');
const I7 = require(path.join(HV.SITE, 'mindmap', 'interactive7.js'));
const { keyCheck, ids } = require('./g7b9.js');

const FEAT = {
  '有維管束嗎？': ['有維管束', '沒有維管束'],
  '會產生種子嗎？': ['會產生種子', '不產生種子'],
  '種子有果實包住嗎？': ['種子有果實包住', '種子裸露、沒有果實包住'],
  '葉脈是平行脈嗎？': ['葉脈是平行脈', '葉脈是網狀脈']
};
const TRUTH = { 地錢: '蘚苔植物', 腎蕨: '蕨類植物', 筆筒樹: '蕨類植物', 臺灣二葉松: '裸子植物', 蘇鐵: '裸子植物', 稻: '單子葉植物', 榕樹: '雙子葉植物' };
const R = I7.figtap.R + I7.figtap.SLOP;
function figtapCheck(q) {
  const fail = [], pid = q.pins.map(p => p.id);
  if (new Set(pid).size !== pid.length) fail.push('pin id 重複');
  if (!pid.includes(q.a)) fail.push('正解 pin 不存在');
  q.pins.forEach((p, i) => q.pins.slice(i + 1).forEach(o => { if (Math.hypot(p.x - o.x, p.y - o.y) < 2 * R) fail.push(p.id + ' 和 ' + o.id + ' 太近'); }));
  if (!I7.figtap.chk(q, { pick: q.a })) fail.push('chk 判正解不對');
  return !fail.length || fail.join('；');
}

module.exports = { ia: { g7b12: Object.assign(ids('g7b12', 1, 8, keyCheck(FEAT, TRUTH)), ids('g7b12', 9, 10, figtapCheck)) } };
if (require.main === module) HV.run(['g7b12']);
