// anim-BO.test.js — 🎬 BO 線對稱：從圖上的多邊形查摺過去有沒有重合、AA′ 有沒有被垂直平分；練習和錯的選項重算（node 測試/anim-BO.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BO.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BO:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4;
const polys = (i, c) => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].filter(m => m[2] === c).map(m => m[1].split('L').map(x => x.split(' ').map(Number)));
const lines = (i, c) => [...draw(i).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)"/g)].filter(m => m[5] === c).map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]), word = (i, s) => words(i).filter(x => x === s).length;
const lap = (a, b) => a.length === b.length && a.every(p => b.some(q => same(p, q))) && b.every(p => a.some(q => same(p, q)));   // 兩塊完全重合＝頂點一個對一個

// 蝴蝶：右半的每一點跟左半等高、離軸一樣遠
{ const L = polys(1, C.blueL), R = polys(1, C.priL); ok(L.length === 2 && R.length === 2 && L.every((w, j) => w.every((p, i) => Math.abs(p[0] + R[j][i][0] - 2 * k.X0) < 0.2 && p[1] === R[j][i][1])), '右半是左半翻過去的'); ok(L[0].some(p => same(p, k.A)) && R[0].some(p => same(p, k.A2)), 'A、A′ 在翅膀上'); }
{ const l = lines(4, C.ink).find(([p, q]) => same(p, k.A) && same(q, k.A2)), m = [(k.A[0] + k.A2[0]) / 2, (k.A[1] + k.A2[1]) / 2]; ok(l && l[0][1] === l[1][1] && m[0] === k.X0, 'AA′ 水平、軸是鉛垂，中點在軸上'); ok(D(k.A, k.A2) === 14 * k.U && D(k.A, m) === 7 * k.U && 7 + 7 === 14 && word(4, '14') === 1 && word(4, '7') === 2 && has(t[3], 'AA′＝14', '14÷2＝7'), '14 和 7'); ok(word(1, 'A′') === 0 && word(2, 'A′') === 1 && word(3, '7') === 0, '名字、數字一步一步出現'); }

// 摺：橘的那塊有沒有剛好蓋住藍的那塊
{ const a = polys(5, C.priL), b = polys(5, C.blueL); ok(a.length === 2 && a.every((p, i) => lap(p, b[i])) && word(5, '✓ 重合') === 2, '長方形兩條中線：重合'); }
{ const a = polys(6, C.priL), b = polys(6, C.blueL), all = [...a[0], ...b[0]]; ok(a.length === 1 && !lap(a[0], b[0]) && Math.max(...a[0].map(p => p[1])) > Math.max(...b[0].map(p => p[1])) + 20 && word(6, '✗ 對不齊') === 1 && all.every(p => p[1] < 350), '長方形對角線：角跑到外面'); }
{ const a = polys(7, C.priL), b = polys(7, C.blueL); ok(a.length === 4 && a.every((p, i) => !lap(p, b[i])) && word(7, '✗') === 4 && has(t[6], '4 種'), '平行四邊形 4 種：都沒有重合');
  // 不只這 4 種：對稱軸一定過中心，過中心的線每 0.5 度試一條，4 個頂點都沒有剛好翻回頂點
  const axes = pts => { let n = 0; for (let d = 0; d < 360; d++) { const r = d / 2 * Math.PI / 180, u = [Math.cos(r), Math.sin(r)]; if (pts.every(p => { const s = p[0] * u[0] + p[1] * u[1], q = [2 * s * u[0] - p[0], 2 * s * u[1] - p[1]]; return pts.some(z => D(z, q) < 0.3); })) n++; } return n; };
  ok(axes(k.PG) === 0 && axes([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(p => p.map(x => x * 100))) === 4 && axes([[-80, -50], [80, -50], [80, 50], [-80, 50]]) === 2, '對稱軸條數：平行四邊形 0、正方形 4、長方形 2');
  ok(lines(9, C.pur).length === 4 + 12 && word(9, '正方形：4 條') === 1 && has(t[8], '4 條', '無限多條'), '第 9 步：4 條、12 條直徑'); }
{ const a = polys(8, C.priL), b = polys(8, C.blueL); ok(lap(a[0], b[0]) && has(t[7], '轉半圈', '錯法'), '剪開轉半圈：疊得上'); }

// 每一步停下來時圖上的字，一個字都不能錯
['對稱軸', '對稱軸|A|A′', '對稱軸|A|A′', '對稱軸|A|A′|14|7|7', '✓ 重合|✓ 重合|兩條都是對稱軸', '跑到外面|✗ 對不齊', '橫的|中線|✗|長的|對角線|✗|斜的|中線|✗|短的|對角線|✗', '轉半圈|✗ 不是對摺', '正方形：4 條|圓：無限多條'].forEach((w, i) => ok(words(i + 1).join('|') === w, `第 ${i + 1} 步圖上的字：${words(i + 1).join('|')}`));

// 練習
const [P, Q, W] = S.prac, v = o => +/[\d.]+/.exec(o)[0];
{ const d = P.calc.d, a = [-d, 0], b = A.h.refl(a, [0, 0], [0, 1]); ok(v(P.opts[P.ans]) === D(a, b) && P.q.includes(`${d} 公分`) && P.opts.map(v).sort((x, y) => x - y).join() === [d / 2, d, 2 * d].join() && has(P.why, '4.5 公分', '9×2＝18'), '題 1'); }
ok(Q.opts[Q.ans] === '2 條' && Q.calc.w !== Q.calc.h && has(Q.q, `長 ${Q.calc.w} `, `寬 ${Q.calc.h} `) && Q.opts.every((o, i) => i === Q.ans || Q.why.includes(o)), '題 2');
{ const { a, b } = W.calc, B = [3, 4], Dd = A.h.refl(B, [0, 0], [1, 0]); // A＝(0, 0)、B＝(3, 4)、C＝(3＋√(b²−16), 0)：AB＝5、BC＝8，翻過去量 CD
  const Cc = [3 + Math.sqrt(b * b - 16), 0], cd = D(Cc, Dd); ok(Math.abs(D(B, [0, 0]) - a) < 1e-9 && Math.abs(D(B, Cc) - b) < 1e-9 && Math.abs(cd - W.ans[0]) < 1e-9 && a !== W.ans[0] && W.why.includes(`寫 ${a} `) && has(W.q, `AB＝${a}`, `BC＝${b}`, 'CD 是幾公分'), '題 3'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-BO: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
