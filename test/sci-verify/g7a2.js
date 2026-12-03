/* g7a2 程式題另一種算法重算（_harness.js）：倍率用連加、視野用直徑比、方向用正負號拼字 */
module.exports = { g7a2: {
  mag: function (v) {
    if (v.ask === 'm') { var s = 0; for (var i = 0; i < v.o; i++) s += v.e; return s; }
    var o = 0; while (o * v.e < v.m) o++; return o;
  },
  fov: function (v) { var r = (180000 / v.m1) / (180000 / v.m0); return Math.round(v.n0 * (v.all ? r * r : r) * 1e6) / 1e6; },
  move: function (v) { return '往' + (v.x < 0 ? '左' : v.x > 0 ? '右' : '') + (v.y < 0 ? '上' : v.y > 0 ? '下' : '') + '推'; }
} };
