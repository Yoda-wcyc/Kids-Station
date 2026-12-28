// anim-AU.test.js — 🎬 AU 質數：從圖上方塊的位置數出幾列幾行、缺幾個、剩幾個；質數用「排得出幾種長方形」重算（node 測試/anim-AU.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AU.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AU:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 排長方形：n 個方塊一塊一塊放進 r 列，最後一行放得滿才算
const rects = n => { const o = []; for (let r = 1; r <= n; r++) { let left = n, c = 0; while (left >= r) { left -= r; c++; } if (!left) o.push([r, c]); } return o; };
const prime = n => rects(n).length === 2, range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), left = (n, r) => { while (n >= r) n -= r; return n; };
// 圖上的方塊：正方形；實心的看底色（邊框一律黑），虛線缺格看邊框
const boxes = (s, ...cs) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)" stroke="([^"]*)" stroke-width="[\d.]+"( stroke-dasharray)?/g)].map(m => ({ x: +m[1] - (m[7] ? 3 : +m[3] < 14 ? 0.5 : 1), y: +m[2] - (m[7] ? 3 : +m[3] < 14 ? 0.5 : 1), w: +m[3] + (m[7] ? 6 : +m[3] < 14 ? 1 : 2), h: +m[4] + (m[7] ? 6 : +m[3] < 14 ? 1 : 2), c: m[7] ? m[6] : m[5], hole: !!m[7], f: m[5] })).filter(b => b.w === b.h && b.f !== 'none' && cs.some(c => b.c === C[c]));
const uniq = a => [...new Set(a.map(x => x.toFixed(1)))].length, shape = B => [uniq(B.map(b => b.y)), uniq(B.map(b => b.x))], solid = B => B.filter(b => !b.hole), holes = B => B.filter(b => b.hole);
const apart = B => B.every((b, i) => B.slice(i + 1).every(q => Math.abs(b.x - q.x) >= b.w || Math.abs(b.y - q.y) >= b.w));
const full = (B, r, c, m) => ok(B.length === r * c && shape(B).join() === [r, c].join() && apart(B), `${m}: ${B.length} blocks, ${shape(B)}`);

full(boxes(draw(0), 'pri'), 1, 6, 'step 1'); full(boxes(draw(1), 'pri'), 1, 6, 'step 2 row'); full(boxes(draw(1), 'blue'), 2, 3, 'step 2');
ok(JSON.stringify(rects(6).slice(0, 2)) === '[[1,6],[2,3]]' && has(t[0], '1×6') && has(t[1], '2 列', '每列 3 個', '2×3'), '6');
// 7：兩種排法缺的格數
{ const s = draw(2), B = boxes(s, 'blue'), H = boxes(s, 'no'); full(boxes(s, 'pri'), 1, 7, 'step 3 row');
  [[2, b => b.x < 320], [3, b => b.x > 320]].forEach(([r, f]) => { const b = B.filter(f), o = H.filter(f), miss = r - left(7, r); ok(b.length === 7 && o.length === miss && uniq([...b, ...o].map(q => Math.round(q.y / 10) * 10)) === r && s.includes(`${r} 列：少 ${miss} 個`) && has(t[2], `${r} 列少 ${miss} 個`), `7 in ${r} rows: ${b.length} + ${o.length}`); }); }
ok([4, 5, 6].every(r => left(7, r) > 0) && has(t[2], '4、5、6 列'), '7 in 4, 5, 6 rows');
full(boxes(draw(3), 'ok'), 1, 7, 'step 4'); ok(prime(7) && has(t[3], '1 和自己') && !boxes(draw(3), 'blue').length, '7 is prime');
ok(rects(1).length === 1 && !prime(1) && boxes(draw(4), 'no').length === 1 && has(t[4], '不是質數'), '1 has one factor');
// 1～30：亮起來的格子
{ const P = range(1, 30).filter(prime), s = draw(5), all = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="54" height="54" rx="8" fill="([^"]*)"[^>]*\/><text [^>]*>(\d+)<\/text>/g)].map(m => ({ at: (+m[2] - 18) / 58 * 10 + (+m[1] - 32) / 58 + 1, on: m[3] === C.ok, n: +m[4] })), g = all.filter(c => c.on).map(c => c.n);
  ok(all.length === 30 && all.every((c, i) => c.n === i + 1 && Math.abs(c.at - c.n) < 0.01), '30 cells, number in the right cell');
  ok(P.length === 10 && P.join() === k.primes.join() && g.map(Math.round).join() === P.join() && s.includes(`質數有 ${P.length} 個`) && has(t[5], '有 10 個'), 'primes 1–30: ' + g); ok(P.filter(n => n % 2 === 0).join() === '2', 'only even prime'); ok(range(1, 30).filter(n => rects(n).length <= 2).length === 11 && has(t[5], '1 不算'), '1 is also one row, so it is excluded'); }
// 51
full(boxes(draw(6), 'pri'), 1, 51, 'step 7'); full(boxes(draw(7), 'blue'), 3, 17, 'step 8');
ok(k.odd[0] % 2 === 1 && !prime(51) && rects(51).some(r => r.join() === '3,17') && has(t[7], '51＝3×17', '每列剛好 17 個'), '51 is odd, not prime');
// 53：每一種排法途中停住時，紅色的就是餘數
k.tries.forEach((r, j) => { const v = Object.assign({}, A.stateAt(S, 8), { q: j + 0.99 }), B = boxes(S.draw(v, A.h), 'pri', 'no'), red = B.filter(b => b.c === C.no), org = B.filter(b => b.c === C.pri), m = left(53, r);
  ok(B.length === 53 && red.length === m && m > 0 && shape(org).join() === [r, (53 - m) / r].join() && apart(B) && draw(8).includes(`剩 ${m} 個`), `53 in ${r} rows: ${red.length} left, ${shape(org)}`); });
{ const B = boxes(draw(9), 'pri', 'no'); full(B, 8, 8, 'step 10'); ok(solid(B).length === 53 && holes(B).length === 64 - 53 && 7 * 7 < 53 && 8 * 8 > 53 && prime(53) && has(t[9], '8×8＝64') && [4, 6].every(r => left(53, r) > 0) && has(t[8], '2、3、5、7'), 'step 10: 53 in 64'); }

// 每一步停下來時，圖上的字要一模一樣（用 | 隔開）；錯一個數字就失敗
['1×6',
  '1×6|2×3|6＝1×6＝2×3',
  '2 列：少 1 個|3 列：少 2 個|4、5、6 列也排不滿',
  '1|7|因數：1、7，剛好 2 個|質數',
  '1|7 是質數|1|1|因數只有 1 個|1 不是質數',
  '1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|質數有 10 個|2 是唯一的偶數',
  '51|是奇數|就是質數？|不一定，排排看',
  '3|17|51＝3×17|不是質數',
  '2 列|剩 1 個|3 列|剩 2 個|5 列|剩 3 個|7 列|剩 4 個|53 個，都有剩',
  '8×8＝64|53 個不夠|試到 7 就好|53 是質數'].forEach((want, i) => { const got = [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text[^>]*>([^<]+)</g)].map(m => m[1]).join('|'); ok(got === want, `圖上的字 step ${i + 1}: ${got}`); });
ok(S.steps.length === 10, 'steps');

// 練習
S.prac.slice(0, 2).forEach((P, i) => { const good = P.opts.filter(o => prime(+o)); ok(P.opts.map(Number).join() === P.calc.of.join() && good.length === 1 && good[0] === P.opts[P.ans], `prac ${i + 1}: ${good}`); [...P.why.matchAll(/(\d+)＝(\d+)×(\d+)/g)].forEach(m => ok(+m[1] === m[2] * m[3], m[0])); });
{ const P = S.prac[2], r = range(P.calc.from, P.calc.to), good = r.filter(prime), odd = r.filter(n => n % 2), no7 = r.filter(n => [2, 3, 5].every(d => n % d)); ok(good.length === P.ans[0] && P.why.includes(good.join('、')) && P.why.includes(`寫 ${odd.length} `) && P.why.includes(`寫 ${no7.length} `) && new Set([good.length, odd.length, no7.length]).size === 3 && no7.includes(49), `prac 3: ${good}; odd ${odd.length}, no 7 ${no7.length}`); }
console.log(`anim-AU: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
