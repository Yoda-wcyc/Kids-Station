/* g7a6 程式題另一種算法重算（_harness.js）：單位都先換成微米再換回去、科學記號從小數字串數位數、倍率先換微米再除 */
var UM = { '公里': 1e9, '公尺': 1e6, '毫米': 1e3, '微米': 1, '奈米': 1e-3 }, SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function sup(n) { return (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(function (c) { return SUP[+c]; }).join(''); }
module.exports = { g7a6: {
  unit: function (v) { return v.x * UM[v.from] / UM[v.to]; },
  sci: function (v) {
    if (v.ask === 'dec') { var p = 1; for (var i = 0; i < Math.abs(v.n); i++) p *= 10; return v.n < 0 ? v.a / p : v.a * p; }
    var s = v.dec, a, n;
    if (s.indexOf('.') >= 0) { var f = s.split('.')[1], k = f.search(/[1-9]/); a = f[k]; n = -(k + 1); }
    else { a = s[0]; n = s.length - 1; }
    return a + '×10' + sup(n) + '公尺';
  },
  ratio: function (v) { return v.pic * 1000 / v.M; }
} };
