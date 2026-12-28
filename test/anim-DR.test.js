// anim-DR.test.js — 🎬 DR 機率：硬幣、骰子全部列出來數；圖上量長條的高、數格子和每一疊幾格（node 測試/anim-DR.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DR.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DR:', m); } };
const gcd = (a, b) => b ? gcd(b, a % b) : a, F = (n, d) => { const g = gcd(n, d); return `[[${n / g}/${d / g}]]`; };
const all = (...L) => L.reduce((o, x) => o.flatMap(a => x.map(b => [...a, b])), [[]]);   // 列出全部
const COIN = ['正', '反'], DIE = [1, 2, 3, 4, 5, 6], P = (space, f) => F(space.filter(f).length, space.length);
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const two = all(COIN, COIN), heads = o => o.filter(x => x === '正').length, dice = all(DIE, DIE), sum = o => o[0] + o[1];
ok(k.tree.join() === two.map(o => o.join('')).join() && P(two, o => heads(o) === 2) === '[[1/4]]' && P(two, o => heads(o) === 1) === '[[1/2]]' && P(two, o => heads(o) === 0) === '[[1/4]]', 'two coins 1/4 1/2 1/4');
const cnt = Array.from({ length: 11 }, (_, i) => dice.filter(o => sum(o) === i + 2).length);
ok(cnt.join() === '1,2,3,4,5,6,5,4,3,2,1' && P(dice, o => sum(o) === 7) === '[[1/6]]' && cnt[5] === 6 * cnt[0] && cnt.length === 11 && P(dice, o => sum(o) === 7) !== '[[1/11]]', 'sums');
ok(k.sim.join() === '101,192,107' && k.sim.reduce((a, b) => a + b) === 400 && k.sim[1] > 1.5 * Math.max(k.sim[0], k.sim[2]), 'simulation numbers');

// 圖
const tags = (s, n) => (s.match(new RegExp(`<${n} [^>]*>`, 'g')) || []).map(r => { const o = {}; r.replace(/ ([\w-]+)="([^"]*)"/g, (_, a, b) => { o[a] = /^-?[\d.]+$/.test(b) ? +b : b; }); return o; });
const texts = s => [...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], z: +m[3], s: m[4], w: +(m[0].match(/textLength="([\d.]+)"/) || [0, 0])[1] })), mid = p => S.draw({ p }, A.h);   // mid(3.5)＝第 4 步演到一半
{ const r = tags(draw(1), 'rect'), bars = r.filter(q => q.width === 150 && !q['stroke-dasharray']).map(q => q.height / 1.05), dash = r.filter(q => q['stroke-dasharray']).map(q => q.height / 1.05); ok(bars.length === 3 && bars.every((x, i) => Math.abs(x - k.sim[i]) < 0.1) && dash.length === 3 && dash.every(x => Math.abs(x * 3 - 400) < 0.5), 'bars drawn to scale: ' + bars); ok(k.sim.every(n => draw(1).includes(`>${n} 次<`)) && draw(1).includes('電腦模擬 400 次') && ![1.2, 1.5, 1.75].some(p => texts(mid(p)).some(x => /^\d+ 次$/.test(x.s))), 'bars labelled 電腦模擬, numbers only after they stop'); }
ok([2, 3].every(i => two.every(o => draw(i).includes(`>${o.join('')}<`))) && tags(draw(3), 'rect').filter(r => r.fill === C.priL).length === 2 && tags(draw(3), 'rect').filter(r => r.fill === C.blueL || r.fill === C.purL).length === 2, 'tree: 4 results, 2 are mixed');
{ const mixed = k.four.map(r => r.filter(f => f[0] !== f[1]).length), y = [104, 188, 272], n = tags(draw(4), 'rect').filter(r => r.fill === C.priL); ok(mixed.join() === '1,3,2' && y.map(q => n.filter(r => r.y + r.height / 2 === q).length).join() === mixed.join() && y.map(q => parseInt(texts(draw(4)).find(x => / 次$/.test(x.s) && x.y === q + 16).s, 10)).join() === mixed.join(), '4 throws: ' + mixed); }
{ const x = tags(draw(5), 'rect').filter(r => r.width === 50 && r.fill === C.paper), n = texts(draw(5)).filter(q => /^\d+$/.test(q.s) && q.z === 36).map(q => +q.s); ok(x.length === 11 && n.join() === '2,3,4,5,6,7,8,9,10,11,12' && tags(draw(5), 'rect').filter(r => r.width === 50 && r.fill === C.priL).length === 1, 'step 6: 11 sums'); }
{ const c = tags(mid(2.001), 'circle').filter(q => q.r === 36), t = texts(mid(2.001)).map(x => x.s); ok(c.length === 2 && ['金色', '正', '反', '正、反', '一樣容易'].every(x => t.includes(x)) && !t.includes('4 種') && !texts(mid(2.8)).some(x => x.s === '4 種'), 'step 3 opens with the root and two coins, no 4 yet'); }
// 搬格子：同一時間只有一組在動
{ const col = p => { const o = {}; [...mid(p).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="50" height="([\d.]+)"[^>]*\/>(?:<g[^>]*>)?(?:<text[^>]*>(\d+)<)?/g)].forEach(m => { if (+m[3] < 49.9 && +m[3] > 33.1) o[m[4] || m[1]] = 1; }); return Object.keys(o); }, seen = new Set(); let most = 0; for (let p = 7.002; p < 7.76; p += 0.006) { const c = col(p).filter(x => +x <= 12 && Number.isInteger(+x)); c.forEach(x => seen.add(x)); most = Math.max(most, c.length); } ok(most === 1 && seen.size === 11, `step 8: one sum at a time: ${most}, ${seen.size} sums`); }
// 每一步停下來時，圖上的字（照畫的順序）要一模一樣
[
  '丟兩枚硬幣，3 種說法 1 3 ？ 正 正 兩正 1 3 ？ 正 反 一正一反 1 3 ？ 反 反 兩反',
  '電腦模擬 400 次 101 次 正 正 兩正 192 次 正 反 一正一反 107 次 反 反 兩反',
  '金色 銀色 正 正 反 反 正 反 正正 正反 反正 反反 4 種 一樣容易',
  '金色 銀色 正 正 反 反 正 反 正正 正反 反正 反反 一正一反 2 4 ＝ 1 2 兩正 1 4 兩反 1 4',
  '丟 4 次，一正一反有幾次？ 正 正 正 反 反 反 正 正 1 次 反 正 正 反 正 正 反 正 3 次 反 反 正 反 正 正 反 正 2 次 電腦模擬 400 次：192 次，接近一半',
  '＋ 和是 7 的機率？ 2 3 4 5 6 7 8 9 10 11 12 11 種裡的 1 種 就是 1 11 ✗',
  '2 3 4 5 6 7 3 4 5 6 7 8 4 5 6 7 8 9 5 6 7 8 9 10 6 7 8 9 10 11 7 8 9 10 11 12 6×6＝36 格 一樣容易 和是 7 有 6 格',
  '2 3 4 5 6 7 8 9 10 11 12 6 36 ＝ 1 6 1 36 差 6 倍',
  '每一種一樣容易嗎？ 正 反 4 種 ✓ 3 種 ✗ 36 格 ✓ 11 種 ✗ 機率＝ 想要的 全部'
].forEach((w, i) => { const g = texts(draw(i)).map(x => x.s.trim()).join(' '); ok(g === w, `step ${i + 1} words: ${g}`); });
// 骰子格：從格子的位置換回兩顆骰子的點數
{ const c = tags(draw(6), 'rect').filter(r => r.width === 50 && r.height === 50), nums = texts(draw(6)).filter(x => /^\d+$/.test(x.s)), xs = [...new Set(c.map(r => r.x))].sort((a, b) => a - b), ys = [...new Set(c.map(r => r.y))].sort((a, b) => a - b), pt = r => [xs.indexOf(r.x) + 1, ys.indexOf(r.y) + 1];
  ok(c.length === 36 && xs.length === 6 && ys.length === 6 && c.every(r => { const n = nums.find(q => Math.abs(q.x + q.w / 2 - r.x - 25) < 1 && q.y > r.y && q.y < r.y + 50); return n && +n.s === sum(pt(r)); }), '36 cells show the right sum');
  const lit = c.filter(r => r.fill === C.priL); ok(lit.length === 6 && lit.every(r => sum(pt(r)) === 7), 'only sum 7 is lit'); }
{ const c = tags(draw(7), 'rect').filter(r => r.width === 50), xs = [...new Set(c.map(r => r.x))].sort((a, b) => a - b), lab = texts(draw(7)).filter(x => x.y === 386).sort((a, b) => a.x - b.x).map(x => +x.s);
  ok(c.length === 36 && xs.map(x => c.filter(r => r.x === x).length).join() === cnt.join() && lab.join() === '2,3,4,5,6,7,8,9,10,11,12', 'step 8 stacks: ' + xs.map(x => c.filter(r => r.x === x).length));
  ok(xs.every(x => { const y = c.filter(r => r.x === x).map(r => r.y).sort((a, b) => b - a); return y.every((q, i) => Math.abs(q - (y[0] - 36 * i)) < 0.11); }), 'stacks have no gap or overlap'); ok(c.filter(r => r.fill === C.priL).length === 6 && c.filter(r => r.fill === C.purL).length === 1, 'step 8 colours'); }
ok(t[0].includes('[[1/3]]') && k.sim.every(n => t[1].includes(`${n} 次`)) && t[1].includes('看起來') && t[3].includes('[[2/4]]＝[[1/2]]') && t[5].includes('共 11 種') && t[5].includes('不對') && t[6].includes('36 格') && t[7].includes('[[6/36]]＝' + P(dice, o => sum(o) === 7)) && t[7].includes(P(dice, o => sum(o) === 2)), 'step text');

// 練習
const [a, b, c] = S.prac, full = q => q.opts.every(o => q.why.includes(o)) && new Set(q.opts).size === 3;
ok(a.opts[a.ans] === P(dice, o => sum(o) === a.calc.s) && a.opts[a.ans] === '[[1/9]]' && a.opts.includes(F(1, 11)) && a.opts.includes(F(dice.filter(o => sum(o) === 5 && o[0] < o[1]).length, 36)) && full(a), 'prac 1');
{ const four = all(COIN, COIN, COIN, COIN), after = four.filter(o => heads(o.slice(0, 3)) === 3); ok(b.opts[b.ans] === P(after, o => o[3] === '正') && b.opts.includes(P(four, o => heads(o) === 4)) && b.opts.includes(P(four, o => heads(o.slice(0, 3)) === 3)) && full(b), 'prac 2'); }
{ const cd = all(COIN, DIE); ok(cd.length === 12 && c.opts[c.ans] === P(cd, o => o[0] === '正' && o[1] % 2 === 0) && c.opts.includes(P(DIE.map(x => [x]), o => o[0] % 2 === 0)) && c.opts.includes(F(3, 2 + 6)) && full(c), 'prac 3'); }
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers are in different places');
console.log(`anim-DR: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
