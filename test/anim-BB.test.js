// anim-BB.test.js — 🎬 BB 二元一次方程式：從圖上數每一列有幾顆紅球、藍球，加總分數和顆數；解用列舉重找（node 測試/anim-BB.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BB.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BB:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

// 解：0～20 全部試一次
const find = (eqs, f = 0) => { const o = []; for (let x = f; x <= 20; x++) for (let y = f; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; }, str = a => JSON.stringify(a);
ok(str(find(['2x＋y＝8'])) === str(k.sol) && k.sol.length === 5, '5 組解');
ok(str(find(['2x＋y＝8', 'x＋y＝6'])) === str([k.sol[k.hit]]), '兩條都對的只有一組 (2, 4)');
ok(!holds('2x＋y＝8', ...k.bad) && val('2x＋y', ...k.bad) === 10 && holds('x＋y＝6', ...k.bad) && str(k.bad) === str([...k.sol[k.hit]].reverse()), '順序反：10 分，顆數還是 6');
ok(k.more.every(([x, y]) => holds('2x＋y＝8', x, y)) && k.more.some(([x]) => x < 0) && k.more.some(([x]) => x % 1), '沒有限制時的解也要對');

// 圖：紅球＝寬 2 格、藍球＝寬 1 格，每一列加起來剛好 8 分
const rows = s => { const R = {}; const add = (y, i, a, b) => { (R[y] = R[y] || { n: [0, 0], span: [] }).n[i]++; R[y].span.push([a, b]); };
  for (const m of s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="76" height="36" rx="18"/g)) add(+m[2], 0, +m[1] - 2, +m[1] + 78);
  for (const m of s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="17"/g)) add(m[2] - 18, 1, m[1] - 20, +m[1] + 20);
  return Object.keys(R).map(Number).sort((a, b) => a - b).map(y => { const q = R[y].span.sort((a, b) => a[0] - b[0]); ok(q[0][0] === k.x0 && q.every((z, i) => !i || z[0] === q[i - 1][1]), `y=${y} 從左邊開始排、沒有空格也沒有重疊`); return [...R[y].n, (q[q.length - 1][1] - k.x0) / k.u]; }); };
[[1, 1], [2, 2], [3, 5], [6, 5]].forEach(([i, n]) => { const r = rows(draw(i)); ok(r.length === n && r.every(([a, b, w], j) => a === k.sol[j][0] && b === k.sol[j][1] && w === 8 && a * k.pt[0] + b * k.pt[1] === k.total), `第 ${i + 1} 步的球 ${str(r)}`); });
{ const s = draw(6); k.sol.forEach(([x, y]) => ok(has(s, `>(${x}, ${y})<`, `>${x + y} 顆 ${x + y === 6 ? '✓' : '✗'}<`), `(${x}, ${y}) 的顆數`)); }
{ const r = rows(draw(7)), s = draw(7); ok(str(r) === str([[2, 4, 8], [4, 2, 10]]) && has(s, '>8 分 ✓<', '>10 分 ✗<', `x1="${k.x0 + 8 * k.u}"`), '順序反的那排凸出 2 分 ' + str(r)); }
ok(has(t[0], '2x＋y＝8', '一共 8 分') && has(t[1], '(0, 8)') && has(t[2], 'x 多 1', 'y 就少 2', '(1, 6)') && [2, 3, 4].every(i => t[3].includes(`(${k.sol[i].join(', ')})`)) && has(t[4], '5 組') && has(t[5], 'x＋y＝6') && has(t[6], '(2, 4)') && has(t[7], '(4, 2)', '2×4＋2＝10'), '旁白');

// 練習
const pair = o => /\((\d+), (\d+)\)/.exec(o).slice(1).map(Number), EQ = [['3x＋y＝11'], ['x＋y＝7', '2x＋y＝10']];
EQ.forEach((e, i) => { const P = S.prac[i], good = P.opts.map((o, j) => e.every(q => P.q.includes(q) && holds(q, ...pair(o))) ? j : -1).filter(j => j >= 0); ok(str(good) === str([P.ans]) && P.opts.every(o => P.why.includes(o) || pair(o).join() === pair(P.opts[P.ans]).join()), `練習 ${i + 1} 只有一個對、每個選項都有說`); });
ok(pair(S.prac[0].opts[3]).reduce((a, b) => a + b) === 11 && pair(S.prac[0].opts[0]).join() === '5,2', '練習 1 錯法：忘了乘 3、順序反');
{ const n = find(['3x＋y＝9']); ok(S.prac[2].q.startsWith('3x＋y＝9') && n.length === 4 && S.prac[2].ans[0] === n.length && n.every(q => S.prac[2].why.includes(`(${q.join(', ')})`)) && n.filter(q => q[0] && q[1]).length === 2, '練習 3：4 組，漏掉有 0 的剩 2 組'); }
{ const v = [3, 9], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(S.prac[2].ans[0]), '練習 3：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BB: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
