/* sci-verify g7a15 react：接尺對照表由自由落體公式重算。
   出題端用 t＝√(2d÷g) 開根號；這裡反過來用二分法找「½gt² 剛好等於 d」的 t（另一種算法），取到 0.01 秒，
   先核對題目附的對照表每一列，再從 v.ds 算正解（avg：三次平均；diff：練習前後縮短多少）。 */
'use strict';
const G = 9.8;
function tFall(cm) { let lo = 0, hi = 1; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (0.5 * G * m * m < cm / 100) lo = m; else hi = m; } return Math.round(lo * 100); }   // 百分之一秒
module.exports = { g7a15: {
  react: (v, q) => {
    (q.fig.rows || []).forEach(r => { if ((tFall(+r[0]) / 100).toFixed(2) !== r[1]) throw new Error('對照表 ' + r[0] + ' 公分寫 ' + r[1] + '，公式算出 ' + (tFall(+r[0]) / 100).toFixed(2)); });
    const h = v.ds.map(tFall);
    if (v.ask === 'diff') return (h[0] - h[1]) / 100;
    const s = h.reduce((a, b) => a + b, 0);
    return s % 3 ? NaN : s / 3 / 100;   // 平均不是剛好到 0.01 秒就算錯
  }
} };
