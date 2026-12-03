// sci-verify g7b4：一律用「配子窮舉」重算（gens 的 f 是查表）。🟩 棋盤方格互動題的 why 也用窮舉對一次（module.exports.ia 掛勾；g7b5 共用 punnettCheck）。
'use strict';
// 兩親代的配子兩兩配對，回 { 基因型: 格數 }（大寫排前面）
function enumCells(p1, p2) {
  var c = {};
  var key = function (ch) { return (ch === ch.toUpperCase() ? '0' : '1') + ch.toUpperCase(); };   // 大寫在前，再照字母（ABO：AO、AB、BO）
  p1.split('').forEach(function (x) { p2.split('').forEach(function (y) { var g = key(x) <= key(y) ? x + y : y + x; c[g] = (c[g] || 0) + 1; }); });
  return c;
}
function pct(p1, p2, test) { var c = enumCells(p1, p2), n = 0; Object.keys(c).forEach(function (g) { if (test(g)) n += c[g]; }); return n / 4 * 100; }
var hasDom = function (g) { return /[A-Z]/.test(g); };
var V = {
  cross: function (v) { return pct(v.p1, v.p2, v.ask === 'rec' ? function (g) { return !hasDom(g); } : v.ask === 'dom' ? hasDom : function (g) { return g === 'Aa'; }); },
  expect: function (v) { return v.N * pct(v.p1, v.p2, v.ask === 'rec' ? function (g) { return !hasDom(g); } : hasDom) / 100; }
};

// 互動題：why 裡每一類都要寫成「類別 n 格」，n＝窮舉的格數
function punnettCheck(q) {
  var c = enumCells(q.p1, q.p2), w = {}, bad = [];
  Object.keys(c).forEach(function (g) { var k = q.ph ? q.ph[g] : g; w[k] = (w[k] || 0) + c[g]; });
  if (q.ph) Object.keys(q.ph).forEach(function (g) { var k = q.ph[g]; if (w[k] == null) w[k] = 0; });
  Object.keys(w).forEach(function (k) { if (q.why.indexOf(k + ' ' + w[k] + ' 格') < 0) bad.push('「' + k + ' ' + w[k] + ' 格」'); });
  return !bad.length || 'why 沒寫' + bad.join('、') + '（配子窮舉）';
}
var ids = function (uid, n) { var o = {}; for (var i = 1; i <= n; i++) o[uid + '-s0' + i] = punnettCheck; return o; };

module.exports = { g7b4: V, ia: { g7b4: ids('g7b4', 4) }, enumCells: enumCells, punnettIds: ids };
if (require.main === module) require('./_harness.js').run(['g7b4']);
