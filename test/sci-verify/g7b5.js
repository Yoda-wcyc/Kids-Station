// sci-verify g7b5：配子窮舉（gens 的 f 用「各給一個基因 1/2」公式）。🟩 棋盤方格互動題的 why 也用窮舉對一次（ia 掛勾，共用 g7b4 的 punnettCheck）。
'use strict';
var B4 = require('./g7b4.js'), ABO = { AA: 'A', AO: 'A', BB: 'B', BO: 'B', AB: 'AB', OO: 'O' };
module.exports = {
  g7b5: { abo: function (v) { var c = B4.enumCells(v.g1, v.g2), n = 0; Object.keys(c).forEach(function (g) { if (ABO[g] === v.t) n += c[g]; }); return n * 25; } },
  ia: { g7b5: B4.punnettIds('g7b5', 4) }
};
if (require.main === module) require('./_harness.js').run(['g7b5']);
