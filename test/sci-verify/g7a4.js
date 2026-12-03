/* g7a4 程式題另一種算法重算（_harness.js）：用 Math.max 找濃的一側，溶質離開它、水走向它 */
module.exports = { g7a4: {
  diff: function (v) {
    var side = ['甲', '乙'], hi = [v.a, v.b].indexOf(Math.max(v.a, v.b)), from = v.ask === 'sol' ? hi : 1 - hi;
    return '由' + side[from] + '側往' + side[1 - from] + '側移動';
  }
} };
