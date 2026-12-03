// g7b15 程式題另一種算法（G7_SCIENCE_SPEC §8 S-C7）：f 用 ÷10^(n-1)；這裡從生產者起每往上一層 ×0.1 逐層重算
module.exports = { g7b15: {
  pyrmd: v => { let e = v.E0; for (let i = 1; i < v.lv; i++) e *= 0.1; return Math.round(e); }
} };
