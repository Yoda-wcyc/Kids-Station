// anim-BC.test.js — 🎬 BC 加減消去：從圖上數每張收據剩幾瓶果汁、幾個麵包，再用價錢加回去；解用列舉重找（node 測試/anim-BC.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BC.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BC:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

const str = a => JSON.stringify(a), find = eqs => { const o = []; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; };
ok(str(find(['2x＋3y＝17', '2x＋y＝11'])) === str([k.ans]) && str(find(['2x＋3y＝17', 'x＋2y＝10'])) === str([k.ans]) && str(find(['2x＋4y＝20', '2x＋3y＝17'])) === str([k.ans]), '兩題的解都是 (4, 3)，乘 2 不會改變解');
ok(str(find(['2x＋2y＝10', '2x＋3y＝17'])) === str([k.wrong]) && !holds('x＋2y＝10', ...k.wrong), '只乘果汁：算出 (−2, 7)，放回原式不對');
ok(8 - 2 !== k.ans[0] && 6 - 2 !== k.ans[1], '2x＝8、2y＝6 用減的不會剛好算對');

// 圖：每張收據上沒有被拿掉的東西（看得見的字）
const seen = (s, i, words) => [...s.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</g)].filter(m => +m[2] === k.ry[i] + 47 && words.includes(m[3])).map(m => [+m[1] - 24, m[3]]);
const cnt = (s, i) => { const a = seen(s, i, ['x', 'y']); ok(a.every(([x, w]) => (w === 'x' ? k.jx : k.bx).includes(x)) && new Set(a.map(q => q[0])).size === a.length, '每個東西一格、放在自己的直行'); return ['x', 'y'].map(w => a.filter(q => q[1] === w).length); };
const pay = ([x, y]) => x * k.ans[0] + y * k.ans[1], WANT = { 0: [[2, 3], [2, 1]], 1: [[2, 3], [2, 1]], 2: [[0, 2], [0, 0]], 4: [[1, 2], [2, 3]], 5: [[2, 4], [2, 3]], 6: [[2, 2], [2, 3]], 7: [[0, 1], [0, 0]] };
Object.keys(WANT).forEach(i => ok(str([cnt(draw(+i), 0), cnt(draw(+i), 1)]) === str(WANT[i]), `第 ${+i + 1} 步的東西 ` + str([cnt(draw(+i), 0), cnt(draw(+i), 1)])));
[[0, 0, '17 元'], [0, 1, '11 元'], [2, 0, '剩 6 元'], [4, 0, '10 元'], [4, 1, '17 元'], [5, 0, '20 元'], [7, 0, '剩 3 元']].forEach(([i, r, s]) => ok(+/\d+/.exec(s)[0] === pay(cnt(draw(i), r)) && draw(i).includes(`>${s}<`), `第 ${i + 1} 步 ${s}`));
ok(pay(cnt(draw(6), 0)) === 14 && draw(6).includes('>還是 10 元？<') && has(draw(6), '>−y<', '>−7<'), '第 7 步：2 瓶 2 個應該是 14 元，不是 10 元；上減下是 −y＝−7');
[3, 8].forEach(i => [0, 1].forEach(r => { const p = seen(draw(i), r, ['4', '3']); ok(p.reduce((n, q) => n + +q[1], 0) === (i === 3 ? k.one : k.two)[r][2] && p.every(([x, w]) => w === (k.jx.includes(x) ? '4' : '3')), `第 ${i + 1} 步價錢加起來 ${str(p)}`); }));

// 式子上下對齊：同一種項在同一直行（正中間 ±1）
const mid = (s, w) => [...s.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*textLength="([\d.]+)"[^>]*>([^<]+)</g)].filter(m => m[4] === w && +m[2] > 180).map(m => +m[1] + m[3] / 2);
[[1, ['2x', '3y', 'y', '17', '11', '＝', '＋']], [5, ['x', '2x', '2y', '4y', '3y', '10', '20', '17', '＝', '＋']]].forEach(([i, W]) => W.forEach(w => { const c = k.col[/x/.test(w) ? 0 : w === '＋' ? 1 : /y/.test(w) ? 2 : w === '＝' ? 3 : 4], m = mid(draw(i), w); ok(m.length && m.every(x => Math.abs(x - c) < 1), `第 ${i + 1} 步 ${w} 對齊 ${m}`); }));
ok(has(t[2], '2 個麵包 6 元', 'y＝3') && has(t[3], '2x＋3＝11', '2x＝8', 'x＝4') && holds('2x＋3＝11', 4, 0) && has(t[5], '2x＋4y＝20') && has(t[6], 'y＝7', 'x＝−2') && has(t[7], '20−17＝3') && has(t[8], 'x＋6＝10', 'x＝4') && holds('x＋6＝10', 4, 0), '旁白');

// 練習
const [P, Q, R] = S.prac;
ok(has(P.q, 'x＋2y＝7', '3x＋2y＝13') && str(find(['x＋2y＝7', '3x＋2y＝13'])) === str([P.ans]) && !holds('x＋2y＝7', P.ans[1], P.ans[0]), '練習 1');
{ const sol = find(['2x＋y＝7', 'x＋3y＝11'])[0], good = Q.opts.map((o, i) => holds(o, ...sol) ? i : -1).filter(i => i >= 0); ok(str(good) === str([Q.ans]) && ['2x＋3y＝11', '2x＋6y＝11', '2x＋3y＝22'].every(w => Q.opts.includes(w) && Q.why.includes(w)), '練習 2 只有整條乘 2 的那條，解還是對的'); }
{ const sol = find(['3x＋2y＝18', '3x−y＝9'])[0], good = R.opts.map((o, i) => holds(o, ...sol) ? i : -1).filter(i => i >= 0); ok(sol && str(good) === str([R.ans]) && R.opts.every(o => R.why.includes(o)), '練習 3 ' + str(sol)); }
console.log(`anim-BC: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
