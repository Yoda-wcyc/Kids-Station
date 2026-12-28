// anim-BP.test.js — 🎬 BP 三視圖：把每一層的格子一個一個投影過去數（不用取最大），跟圖上正方形的位置比；練習和錯的選項重算（node 測試/anim-BP.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BP.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BP:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y));
const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]), word = (i, s) => words(i).filter(x => x === s).length;
// 視圖：每個積木打到牆上的格子收進 Set，再數每一直排有幾格
const cubes = (back, front) => [back, front].flatMap((r, d) => r.flatMap((n, x) => Array.from({ length: n }, (_, z) => ({ x, d, z })))), shade = (cs, f) => { const s = new Set(cs.map(c => f(c) + ',' + c.z)), o = {}; s.forEach(q => { const c = q.split(',')[0]; o[c] = (o[c] || 0) + 1; }); return Object.keys(o).sort((a, b) => a - b).map(c => o[c]); };
const front = cs => shade(cs, c => c.x), right = cs => shade(cs, c => 1 - c.d), back = cs => shade(cs, c => 9 - c.x);   // 從右邊看：前排（d＝1）在左
const cs = cubes(k.back, k.front);
ok(cs.length === 7 && k.total === 7 && k.back.join() === '3,1' && k.front.join() === '1,2' && has(t[0], '後排 3、1', '前排 1、2') && has(t[1], '3＋1＋1＋2＝7'), '7 個');
ok(front(cs).join() === '3,2' && right(cs).join() === '2,3' && back(cs).join() === '2,3' && new Set(cs.map(c => c.x + ',' + c.d)).size === 4, '三個方向');
ok(has(t[3], '看到 3', '看到 2') && has(t[4], '3＋1＝4') && k.back[0] + k.front[0] === 4 && front(cs)[0] !== 4 && has(t[5], '前排 1 和 2，看到 2', '後排 3 和 1，看到 3') && has(t[6], '4 格', '2×2') && has(t[7], '3、2', '2、3'), '旁白');

// 圖上的面
const faces = i => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)" stroke="([^"]*)"/g)].filter(m => m[3] !== 'none').map(m => ({ p: m[1].split('L').map(x => x.split(' ').map(Number)), f: m[2] })).map(o => ({ f: o.f, x: Math.min(...o.p.map(q => q[0])), y: Math.min(...o.p.map(q => q[1])), w: Math.max(...o.p.map(q => q[0])) - Math.min(...o.p.map(q => q[0])), h: Math.max(...o.p.map(q => q[1])) - Math.min(...o.p.map(q => q[1])) }));
const cubeF = i => faces(i).filter(o => o.f !== C.paper), sq = (i, u) => cubeF(i).filter(o => Math.abs(o.w - u) < 0.3 && Math.abs(o.h - u) < 0.3), cols = a => { const m = {}; new Set(a.map(o => o.x + ',' + o.y)).forEach(q => { const x = q.split(',')[0]; m[x] = (m[x] || 0) + 1; }); return Object.keys(m).sort((p, q) => p - q).map(x => m[x]); };
{ const a = sq(2, 68), at = new Set(a.map(o => o.x + ',' + o.y)); ok(a.length === 7 && at.size === 7 && a.every((p, i) => a.every((q, j) => i === j || Math.abs(p.x - q.x) >= 67.9 || Math.abs(p.y - q.y) >= 67.9)) && JSON.stringify(words(2)) === JSON.stringify([...'1234567', ...'3＋1＋1＋2', '＝7']), '第 2 步：7 個正面都看得到、不互相蓋住，編號 1～7，下面寫 3＋1＋1＋2＝7');
  const b = a.filter(o => o.f === C.blueL), f = a.filter(o => o.f === C.priL); ok(cols(b).join() === k.back.join() && cols(f).join() === k.front.join() && Math.max(...b.map(o => o.x)) < Math.min(...f.map(o => o.x)), '後排、前排拉開，各欄層數對'); }
ok(cubeF(3).length === 21 && sq(3, 68).length === 7, '第 3 步：7 個積木各畫 3 面');
ok(cols(sq(4, 68)).join() === front(cs).join() && word(4, '3 層') === 1 && word(4, '2 層') === 1, '第 4 步：壓扁後就是從前面看');
ok(cols(sq(6, 68)).join() === right(cs).join(), '第 6 步：從右邊看');
{ const a = sq(6, 68), xs = [...new Set(a.map(o => o.x))].sort((p, q) => p - q); ok(a.filter(o => o.f === C.priL).every(o => o.x === xs[0]) && a.filter(o => o.f === C.blueL).every(o => o.x === xs[1]) && xs.length === 2, '從右邊看，前排在左'); }
ok(new Set(sq(7, 100).map(o => o.x + ',' + o.y)).size === 4, '第 7 步：4 格');
{ const a = sq(8, 68), L = a.filter(o => o.x < 300), R = a.filter(o => o.x > 300); ok(cols(L).join() === front(cs).join() && cols(R).join() === back(cs).join() && cols(L).reverse().join() === cols(R).join(), '第 8 步：左右相反'); }
{ const m = [...draw(5).matchAll(/<rect x="252" y="([\d.]+)"[^>]*stroke="([^"]*)"/g)].filter(x => x[2] === C.no).map(x => +x[1]); ok(m.length === 1 && m[0] === Math.max(...sq(5, 68).map(o => o.y + 68)) - 4 * 68, '第 5 步：紅框在第 4 層'); }

// 第 4、6 步：兩個綠框的高＝那一欄（排）看到幾層
{ const box = i => [...draw(i).matchAll(/<rect x="(252|320)"[^>]*height="([\d.]+)"[^>]*stroke="([^"]*)"/g)].filter(m => m[3] === C.ok).map(m => m[2] / 68); ok(box(4).join() === front(cs).join() && box(6).join() === right(cs).join() && word(6, '2 層') === 1 && word(6, '3 層') === 1, '綠框的高：' + box(4) + '；' + box(6)); }

// 每一步停下來時圖上的字，一個字都不能錯；第 8 步再比左右兩邊各寫什麼
['後排|前排|左欄|右欄|3|1|1|2|前面|數字是|疊幾層', '1|2|3|4|5|6|7|3|＋|1|＋|1|＋|2|＝7', '前視圖|右視圖|上視圖', '左欄 3 和 1|3 層|右欄 1 和 2|2 層|前視圖', '✗|3＋1＝4|4 層？|這 1 個只是|擋在前面', '前排 1 和 2|2 層|後排 3 和 1|3 層|右視圖', '後排|前排|左欄|右欄|？|？|？|？|上視圖|2×2|疊幾層|看不出來', '從前面看|左欄|右欄|3、2|從後面看|右欄|左欄|2、3|左右相反'].forEach((w, i) => ok(words(i + 1).join('|') === w, `第 ${i + 1} 步圖上的字：${words(i + 1).join('|')}`));
{ const g = [...draw(8).matchAll(/translate\(([\d.]+) ([\d.]+)\) scale\([\d.]+\)"><text[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], t: m[3] })).sort((a, b) => a.y - b.y || a.x - b.x), side = f => g.filter(f).map(o => o.t).join('|'); ok(side(o => o.x < 300) === '從前面看|左欄|右欄|3、2' && side(o => o.x > 340) === '從後面看|右欄|左欄|2、3', '第 8 步左右兩邊的字：' + side(o => o.x < 300) + '；' + side(o => o.x > 340)); }

// 練習
const [P, Q, W] = S.prac, J = a => a.join('、'), sum = c => c.back.map((b, i) => b + c.front[i]), add = a => a.reduce((x, y) => x + y, 0), one = (p, x) => p.opts[p.ans] === x && p.opts.filter(o => o === x).length === 1;
{ const c = P.calc; ok(one(P, J(front(cubes(c.back, c.front)))) && P.opts.includes(J(sum(c))) && P.opts.includes(J(c.front)) && has(P.q, J(c.back), J(c.front)) && P.opts[P.ans] === '2、3、1', '題 1'); }
{ const c = Q.calc, r = right(cubes(c.back, c.front)); ok(one(Q, J(r)) && [[...r].reverse(), [add(c.front), add(c.back)], [c.front[2], c.back[2]]].every(x => Q.opts.includes(J(x)) && Q.why.includes(J(x))) && has(Q.q, J(c.back), J(c.front)), '題 2'); }
{ const c = W.calc, a = cubes(c.back, c.front); ok(W.ans[0] === new Set(a.map(o => o.x + ',' + o.z)).size && a.length === 11 && add(c.front) === 5 && ![11, 5].includes(W.ans[0]) && has(W.why, '寫 11', '寫 5', J(front(a))) && has(W.q, J(c.back), J(c.front)), '題 3'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-BP: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
