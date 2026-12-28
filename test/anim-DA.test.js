// anim-DA.test.js — 🎬 DA 連比：列舉找最小的一組、數圖上的珠子、700 顆一份一份發、練習代回去（node 測試/anim-DA.test.js）
'use strict';
const path = require('path');
const A = require(path.join(__dirname, '..', 'math', 'anim.js')), S = require(path.join(__dirname, '..', 'math', 'anim', 'DA.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DA:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), txt = i => (draw(i).match(/>[^<>]+<\/text>/g) || []).map(x => x.slice(1, -7));
const same = (a, b, c, d) => a * d === b * c, R = a => a.join('：');
// 最小的正整數 a、b、c，a：b 和 b：c 都對（一個一個試）
const chain = (ab, bc) => { for (let b = 1; b < 200; b++) for (let a = 1; a < 200; a++) if (same(a, b, ...ab)) for (let c = 1; c < 200; c++) if (same(b, c, ...bc)) return [a, b, c]; };
const all = chain(k.top, k.bot);
ok(R(all) === '8：12：15' && R(k.all) === R(all) && k.mid === all[1], '最小的連比 ' + all);
// 700 顆一輪一輪發，每輪照份數給
const deal = (r, n) => { const o = r.map(() => 0); let left = n; const s = r.reduce((x, y) => x + y); while (left >= s) { r.forEach((x, i) => { o[i] += x; left -= x; }); } return left ? null : o; };
const good = deal(all, k.total), bad = deal(k.bad, k.total);
ok(R(good) === '160：240：300' && R(bad) === '140：210：350', '發 700 顆 ' + good + ' / ' + bad);
ok(same(good[0], good[1], 2, 3) && same(good[1], good[2], 4, 5) && same(bad[0], bad[1], 2, 3) && !same(bad[1], bad[2], 4, 5) && same(bad[1], bad[2], 3, 5), '對的兩個比都合、錯的第二個比不合');

// 圖上的珠子：顏色、位置
const bead = (i, src = draw(i)) => (src.match(/<circle [^>]*>/g) || []).map(c => { const g = a => (new RegExp(` ${a}="([^"]*)"`).exec(c) || [])[1]; return { x: +g('cx'), y: +g('cy'), f: g('fill'), w: g('stroke-width') }; }).filter(c => c.f !== 'none');
const uniq = b => [...new Set(b.map(c => c.x + ',' + c.y + ',' + c.f))].map(x => { const [a, y, ...f] = x.split(','); return { x: +a, y: +y, f: f.join(',') }; });
const cnt = (b, f) => b.filter(c => c.f === f).length, rows = b => { const ys = [...new Set(b.map(c => c.y))].sort((x, y) => x - y); return ys.map(y => { const r = b.filter(c => c.y === y); return [cnt(r, C.no), cnt(r, C.paper), cnt(r, C.blue)].join(); }); };
[1, 2, 3].forEach(i => ok(rows(uniq(bead(i))).join('|') === '2,3,0|0,4,5', `第 ${i} 步：上排 2、3，下排 4、5 ` + rows(uniq(bead(i)))));
const rep = (n, x) => Array(n).fill(x);
ok(rows(uniq(bead(4))).join('|') === [...rep(4, '2,3,0'), '0,4,5'].join('|') && rows(uniq(bead(5))).join('|') === [...rep(4, '2,3,0'), ...rep(3, '0,4,5')].join('|'), '第 4、5 步：4 串 2：3、3 串 4：5 ' + rows(uniq(bead(5))));
// 6、7：兩排的 12 顆白珠一顆一顆疊在一起，剩 8、12、15；同色在一起、間隔一樣
[6, 7].forEach(i => { const b = bead(i), u = uniq(b), xs = f => u.filter(c => c.f === f).map(c => c.x), [r, w, l] = [C.no, C.paper, C.blue].map(xs); ok([r, w, l].map(x => x.length).join() === all.join() && b.filter(c => c.f === C.paper).length === 24, `第 ${i} 步：${[r, w, l].map(x => x.length)}`); ok(Math.max(...r) < Math.min(...w) && Math.max(...w) < Math.min(...l) && [r, w, l].every(x => [...new Set(x)].sort((p, q) => p - q).every((n, j, z) => !j || Math.abs(n - z[j - 1] - 44) < 0.11)), '同色在一起'); });
{ const u = uniq(bead(2)), xs = y => u.filter(c => c.f === C.paper && c.y === y).map(c => c.x).sort((a, b) => a - b), [a, b] = [...new Set(u.map(c => c.y))].sort((x, y) => x - y).map(xs); ok(a.every((x, i) => x === b[i]) && b.length === a.length + 1, '第 2 步白珠對齊，下面多 1 顆'); }
// 7：圖上的數字
ok(all.every((n, i) => txt(7).includes(`${n}×20`) && txt(7).includes(String(good[i]))) && txt(7).includes('1 份：700÷35＝20 顆') && good.reduce((x, y) => x + y) === 700, '第 7 步圖上 ' + txt(7));
// 8：一塊 70，2、3、5 塊
ok(txt(8).filter(x => x === '70').length === 10 && rows(uniq(bead(8)).filter(c => [C.no, C.paper, C.blue].includes(c.f))).join('|') === '2,0,0|0,3,0|0,0,5' && [140, 210, 350].every(x => txt(8).includes(String(x))) && 70 * 10 === k.total, '第 8 步 10 塊 70');
// 9：兩條一樣長，甲 3 格、乙 2 格
{ const r = (draw(9).match(/<rect [^>]*>/g) || []).map(x => ({ w: +/ width="([\d.]+)"/.exec(x)[1], y: +/ y="([\d.]+)"/.exec(x)[1], f: / fill="([^"]*)"/.exec(x)[1] })), jia = r.filter(x => x.f === C.priL), yi = r.filter(x => x.f === C.blueL); ok(jia.length === 3 && yi.length === 4 && 2 * jia[0].w === 3 * yi[0].w && same(jia[0].w, yi[0].w, 3, 2), '甲 2 條＝乙 3 條，甲：乙＝3：2'); }
ok(t[4 - 1].includes('8：12') && t[5 - 1].includes('12：15') && t[6 - 1].includes(R(all)) && t[7 - 1].includes('＝35 份') && t[7 - 1].includes('紅 160、白 240、藍 300') && t[8 - 1].includes('210：350＝3：5') && t[9 - 1].includes('甲：乙＝3：2'), '旁白的數字');

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
['紅：白＝2：3 白：藍＝4：5 紅：白：藍＝？',
    '紅：白＝2：3 白：藍＝4：5 ？ 不能接成 2：3：5',
    '3 份 4 份 3×4＝12 4×3＝12',
    '4 組 都是 2：3 8：12',
    '8：12 3 組 12：15 都是 4：5 都有 12 顆白珠',
    '紅 白 藍 8 12 15 紅：白：藍＝8：12：15',
    '8＋12＋15＝35 份 1 份：700÷35＝20 顆 8×20 160 12×20 240 15×20 300',
    '2：3：5 紅 白 藍 70 70 140 70 70 70 210 70 70 70 70 70 350 210：350＝3：5 ？ 題目是 4：5，不合',
    '甲 乙 甲×2＝乙×3 甲 3 格 乙 2 格 甲：乙＝3：2'
].forEach((w, i, all) => { const g = [...draw(i + 1).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '); ok(g === w && all.length === S.steps.length, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半（第 n 步演到 t）：答案不可以先跑出來，數字要跟畫面同時到
const mid = (n, t) => S.draw({ p: n - 1 + t }, A.h), word = (n, t) => [...mid(n, t).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
ok(rows(uniq(bead(0, mid(4, 0.36)))).join('|') === '2,3,0|2,3,0|0,4,5' && word(4, 0.36) === '2 組' && word(4, 0.28) === '1 組', '第 4 步一半：落定 2 串就寫 2 組 ' + word(4, 0.36));
{ const u = uniq(bead(0, mid(6, 0.22))), xs = c => [...new Set(c.map(q => q.x))].sort((a, b) => a - b).join(), w = u.filter(c => c.f === C.paper), up = w.filter(c => c.y < 200), lo = w.filter(c => c.y > 200); ok(up.length === 12 && lo.length === 12 && xs(up) === xs(lo) && word(6, 0.22) === '', '第 6 步一半：下面排成一樣的 3 欄 4 列，還沒報數字'); }
// 白珠一路都沒有碰到紅珠、藍珠
for (let i = 0; i <= 45; i++) { const u = uniq(bead(0, mid(6, 0.001 + i / 100))), w = u.filter(c => c.f === C.paper), o = u.filter(c => [C.no, C.blue].includes(c.f)); ok(w.every(a => o.every(b => Math.hypot(a.x - b.x, a.y - b.y) > 34)), `第 6 步 ${i / 100}：白珠碰到別的珠子`); }

// 練習
const [P1, P2, P3] = S.prac, r = o => o.split('：').map(Number);
{ const a = chain(P1.calc.ab, P1.calc.bc), good1 = P1.opts.map(o => { const q = r(o); return same(q[0], q[1], ...P1.calc.ab) && same(q[1], q[2], ...P1.calc.bc); }); ok(good1.filter(Boolean).length === 1 && good1[P1.ans] && P1.opts[P1.ans] === R(a) && P1.opts.every(o => P1.why.includes(o)), '練習 1 只有一個對 ' + a);
  const [x, y] = P1.calc.ab, [u, w] = P1.calc.bc; ok(P1.opts.includes(R([x, y, w])) && P1.opts.includes(R([x, u, w])) && P1.opts.includes(R([a[0], a[1], w])), '練習 1 的錯法'); }
{ const { r: q, x } = P2.calc; let z = 0; for (let i = 1; i < 500; i++) if (same(x, i, q[0], q[2])) z = i; ok(z === P2.ans[0] && z !== x + q[2] - q[0] && P2.why.includes(String(x + q[2] - q[0])), '練習 2：' + z); }
{ const good3 = P3.opts.map(o => { const [x, y] = r(o); return P3.calc.a * x === P3.calc.b * y; }); ok(good3.filter(Boolean).length === 1 && good3[P3.ans] && P3.opts.every(o => P3.why.includes(o)), '練習 3 代回去'); }
console.log(`anim-DA: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
