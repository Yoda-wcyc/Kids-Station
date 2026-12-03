// sci-verify g7b1：從 v 用另一種想法重算。chrom 先算生殖細胞（一半），其他由它組回去；ncell 一次一次加倍。
module.exports = { g7b1: {
  chrom: function (v) { var gam = v.n2 / 2; return { gam: gam, pair: gam, zyg: gam + gam, body: v.n2 }[v.ask]; },
  ncell: function (v) { var c = v.m; for (var j = 0; j < v.k; j++) c += c; return c; }
} };
