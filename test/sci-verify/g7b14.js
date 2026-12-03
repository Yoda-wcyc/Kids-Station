// g7b14 程式題另一種算法（G7_SCIENCE_SPEC §8 S-C7）：f 先選第二次有記號數倒推族群數；這裡照比例 R/C ＝ M/N 逐一找整數 N
module.exports = { g7b14: {
  capture: v => { for (let N = 1; N <= 100000; N++) if (N * v.R === v.M * v.C) return N; return NaN; },   // 找不到整數＝答案不是整數，比對會失敗
  quad: v => v.xs.reduce((s, x) => s + x, 0) * v.area / v.xs.length   // 先乘總面積再除樣區數
} };
