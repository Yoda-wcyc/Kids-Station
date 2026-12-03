/* test/sci-verify/g7b9.js — S-C6：檢索表每張生物卡只走得到一個終點（G7_SCIENCE_SPEC §8 S-C6 驗收）。
   掛在 module.exports.ia（_harness 的互動題掛勾），每題一個 keyCheck；單獨跑：node test/sci-verify/g7b9.js。
   另一種走法：不看資料檔的 a，只拿卡片自己列的特徵走——每一步「是」的特徵和「否」的特徵，卡片上剛好只能有一個；走到的終點再跟 a、跟這裡獨立寫的真實歸類表 TRUTH 比。
   也查檢索表本身：每個節點都走得到、沒有迴圈或合流、終點不重複；補完分支（mc＋blank）的正解＝被擦掉那一步原本的問題。
   g7b12、g7b13 共用這裡的 keyCheck、ids（module.exports 的函式不會被 harness 當成單元）。 */
'use strict';
const path = require('path');
const HV = require('./_harness.js');
const I7 = require(path.join(HV.SITE, 'mindmap', 'interactive7.js'));

// FEAT：問題文字 → [選「是」的特徵, 選「否」的特徵]（卡片 f 要一字不差列出其中一個）；TRUTH：卡名 → 應該走到的終點
// 回 item → true｜訊息
const keyCheck = (FEAT, TRUTH) => q => {
  const key = q.key || {}, start = q.start || Object.keys(key)[0], seen = new Set(), leaves = [], fail = [];
  (function w(x, depth) {
    if (depth > 30) { fail.push('檢索表太深或有迴圈'); return; }
    if (!key[x]) { leaves.push(x); return; }
    if (seen.has(x)) { fail.push('節點 ' + x + ' 被兩條路走到（迴圈或合流）'); return; }
    seen.add(x); w(key[x].y, depth + 1); w(key[x].n, depth + 1);
  })(start, 0);
  Object.keys(key).forEach(k => {
    if (!seen.has(k)) fail.push('節點 ' + k + ' 從起點走不到');
    if (!FEAT[key[k].q]) fail.push('問題「' + key[k].q + '」沒有在 sci-verify 寫是／否的特徵');
  });
  if (new Set(leaves).size !== leaves.length) fail.push('終點名稱重複 ' + leaves.join('、'));
  if (q.mode === 'mc') {   // 補完分支
    if (!key[q.blank]) fail.push('blank 不是檢索表的節點');
    else if (q.opts[q.a] !== key[q.blank].q) fail.push('補完分支的正解應該是「' + key[q.blank].q + '」');
    return !fail.length || fail.join('；');
  }
  const f = (q.card && q.card.f) || [], t = (q.card || {}).t;
  Object.keys(FEAT).forEach(k => { const [y, n] = FEAT[k]; if (f.includes(y) && f.includes(n)) fail.push('卡片同時有「' + y + '」和「' + n + '」'); });
  let cur = start; const p = [];
  while (key[cur]) {
    const pair = FEAT[key[cur].q]; if (!pair) break;
    const hy = f.includes(pair[0]), hn = f.includes(pair[1]);
    if (hy === hn) { fail.push('（' + t + '）在「' + key[cur].q + '」這一步' + (hy ? '是、否兩條路都能走' : '卡片沒寫這個特徵，走不下去')); cur = null; break; }
    p.push(hy ? 'y' : 'n'); cur = hy ? key[cur].y : key[cur].n;
  }
  if (cur != null) {
    if (cur !== q.a) fail.push('（' + t + '）照卡片特徵走到「' + cur + '」，資料寫 a＝' + q.a);
    if (TRUTH[t] !== cur) fail.push('（' + t + '）應該歸到「' + TRUTH[t] + '」，走到「' + cur + '」');
    if (!I7.key.chk(q, { path: p })) fail.push('interactive7 的 chk 判這條路不對');
  }
  return !fail.length || fail.join('；');
};
// '<uid>-s01'…'-s<n>'（從 from 起）都掛同一個檢查
const ids = (uid, from, to, fn) => { const o = {}; for (let i = from; i <= to; i++) o[uid + '-s' + String(i).padStart(2, '0')] = fn; return o; };

const FEAT = {
  '有翅膀嗎？': ['有翅膀', '沒有翅膀'],
  '有尾巴嗎？': ['有尾巴', '沒有尾巴'],
  '腳超過四隻嗎？': ['腳超過四隻', '腳不超過四隻'],
  '身上有斑點嗎？': ['身上有斑點', '身上沒有斑點']
};
const TRUTH = { 怪獸卡甲: '飛尾獸', 怪獸卡乙: '多足獸', 怪獸卡丙: '斑斑獸', 怪獸卡丁: '圓翼獸', 怪獸卡戊: '光光獸' };
module.exports = { ia: { g7b9: ids('g7b9', 1, 6, keyCheck(FEAT, TRUTH)) }, keyCheck, ids };
if (require.main === module) HV.run(['g7b9']);
