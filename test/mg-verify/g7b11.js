// 七下 5-2 統計數據 的驗算（另一種算法）：平均數用浮點、中位數用「數比它小的有幾個」找排名（不排序）、
// 次數分配表展開成每個人一筆或累加人數找第 k 人、眾數用計數表、缺的一筆用暴力試。
const { R } = require('../../math/grade.js').H;
const dec = x => R(Math.round(x * 100), 100);
const avg = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
// 不排序找中位數：第 k 小（從 0 起）＝比它小的剛好 k 個（資料不重複）
const kth = (xs, k) => xs.find(x => xs.filter(y => y < x).length === k);
const median = xs => (xs.length % 2 ? kth(xs, (xs.length - 1) / 2) : (kth(xs, xs.length / 2 - 1) + kth(xs, xs.length / 2)) / 2);
const expand = (vals, cnt) => vals.flatMap((v, i) => Array(cnt[i]).fill(v));
// 次數分配表第 k 人（從 1 起）：一格一格累加人數
const person = (vals, cnt, k) => { let acc = 0; for (let i = 0; i < vals.length; i++) { acc += cnt[i]; if (acc >= k) return vals[i]; } };
const modeOf = xs => { const m = new Map(); xs.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1])[0][0]; };
module.exports = {
  mean: v => dec(avg(v.xs)),
  med: v => dec(median(v.xs)),
  mode: v => R(modeOf(v.xs)),
  fmode: v => R(modeOf(expand(v.vals, v.cnt))),
  table: v => dec(avg(expand(v.vals, v.cnt))),
  miss: v => { const s = v.xs.reduce((a, b) => a + b, 0); for (let y = 0; y <= 100; y++) if ((s + y) === v.m * v.c) return R(y); },
  medmc: v => dec(median(v.xs)),
  tmed: v => { const N = v.cnt.reduce((a, b) => a + b, 0); return dec((person(v.vals, v.cnt, N / 2) + person(v.vals, v.cnt, N / 2 + 1)) / 2); },
  best: v => (v.kind === 'cat' ? '眾數' : avg(v.xs) > 1.3 * median(v.xs) ? '中位數' : '平均數'),
  change: v => {
    const ys = v.xs.concat([v.x]), d = (a, b) => (Math.abs(b - a) < 1e-9 ? '不變' : b > a ? '變大' : '變小');
    const med6 = (() => { const s = ys.slice(); for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (s[j] < s[i]) [s[i], s[j]] = [s[j], s[i]]; return (s[2] + s[3]) / 2; })();
    return '平均數' + d(avg(v.xs), avg(ys)) + '，中位數' + d(median(v.xs), med6);
  },
  merge: v => dec(avg(Array(v.n1).fill(v.m1).concat(Array(v.n2).fill(v.m2))))
};
