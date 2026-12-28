// anim-BL.test.js — 🎬 BL 直方圖：從圖上每張數字卡落在哪一組重新數人數、量長條的高和縫；錯法和百分率另外算（node 測試/anim-BL.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BL.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BL:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.11) => Math.abs(a - b) < e;
const PLAN = '52 58 61 63 65 68 69 70 70 72 74 75 77 79 80 83 86 88 91 95'.split(' ').map(Number);
ok(k.d.join() === PLAN.join() && has(t[0], '20 個人', '最低 52', '最高 95') && Math.min(...PLAN) === 52 && Math.max(...PLAN) === 95 && PLAN.length === 20, '20 個分數');
// 一組一組比：lo ≤ n ＜ lo＋10
const count = (d, left) => [50, 60, 70, 80, 90].map(lo => d.filter(n => left && n === 70 ? lo === 60 : n >= lo && n < lo + 10).length), right = count(PLAN), wrong = count(PLAN, 1);
ok(right.join() === '2,5,7,4,2' && wrong.join() === '2,7,5,4,2' && right.reduce((a, b) => a + b) === 20 && has(t[4], '2、5、7、4、2') && has(t[6], '7 人和 5 人'), '放右邊 ' + right + '；70 放左邊 ' + wrong);

// 圖上的卡：分數、中心
const cards = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.-]+)" width="52" height="28"[^>]*\/><text x="([\d.]+)"[^>]*>(\d+)<\/text>/g)].map(m => ({ x: +m[3], y: +m[2] + 14, n: +m[4] }));
{ const c = cards(draw(5)); ok(c.length === 20 && c.map(q => q.n).join() === PLAN.join() && c.every(q => { const lo = 50 + 10 * Math.floor((q.x - k.x0) / k.bw); return lo <= q.n && q.n < lo + 10; }), '每張卡在對的組');
  const by = {}; c.forEach(q => (by[q.x] = by[q.x] || []).push(q.y)); ok(Object.keys(by).length === 5 && Object.values(by).every(a => a.sort((p, q) => q - p).every((y, i) => near(y, k.base - (i + 0.5) * k.ch))), '一張一張疊好，沒有空格、沒有疊在一起');
  ok(right.every(n => has(draw(5), `>${n} 人<`)), '人數'); }
ok([[2, 7], [3, 9], [4, 15], [5, 20]].every(([i, n]) => cards(draw(i)).filter(q => q.y > 100).length === n), '每一步掉幾張：7、9、15、20');
// 第 1 步：20 張散在桌上（還沒有組界），放大以後也不重疊、不出畫面，而且不是照大小排
{ const s = draw(1), c = cards(s), z = +/scale\(([\d.]+)\) translate\(-/.exec(s)[1], hw = k.cw * z / 2 + 3; ok(c.length === 20 && c.map(q => q.n).join() === PLAN.join() && !has(s, '<line') && z > 1.4 && c.every((a, i) => a.x - hw > 0 && a.x + hw < 640 && a.y > 60 && a.y < k.base && c.slice(i + 1).every(b => Math.abs(a.x - b.x) > 2 * hw || Math.abs(a.y - b.y) > 28 * z)) && [...c].sort((a, b) => Math.round(a.y / 75) - Math.round(b.y / 75) || a.x - b.x).map(q => q.n).join() !== PLAN.join(), '第 1 步：20 張散開'); }
ok(cards(S.draw({ p: 2.55 }, A.h)).filter(q => q.n === 70).every(q => near(q.x, k.x0 + 2 * k.bw) && q.y > 100) && near(cards(S.draw({ p: 3.78 }, A.h)).find(q => q.n === 80).x, k.x0 + 3 * k.bw), '70、80 停在交界');
// 途中：同時最多一張在空中，任兩張不重疊
{ let bad = 0; for (let p = 1; p <= 5; p += 0.004) { const c = cards(S.draw({ p }, A.h)); c.forEach((a, i) => c.slice(i + 1).forEach(b => { if (Math.abs(a.x - b.x) < k.cw - 1 && Math.abs(a.y - b.y) < 27) bad++; })); } ok(!bad, '途中卡片不重疊：' + bad); }

// 長條
const bars = (s, f) => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="108" height="([\d.]+)" rx="0" fill="([^"]*)"/g)].filter(m => !f || m[4] === f).map(m => ({ x: +m[1], y: +m[2], h: m[3] / k.ch, f: m[4] }));
const sum = s => { const o = [0, 0, 0, 0, 0]; bars(s).forEach(b => { o[Math.round((b.x - k.x0) / k.bw)] += b.h; }); return o.join(); };
ok(sum(draw(6)) === right.join() && [...new Set(bars(draw(6)).map(b => b.x))].sort((a, b) => a - b).every((x, i) => near(x, k.x0 + i * k.bw)), '長條的高＝人數，左右剛好接起來：' + sum(draw(6)));
ok(sum(draw(7)) === wrong.join() && has(draw(7), '>7 人<', '>5 人<') && (draw(7).match(/>70</g) || []).length === 3 && sum(draw(8)) === right.join(), '錯法的圖 ' + sum(draw(7)) + '，第 8 步搬回來');
{ const s = draw(8), g = [...s.matchAll(/width="27" height="32" rx="0" fill="([^"]*)"/g)].map(m => m[1]); ok(g.length === 20 && g.filter(f => f === C.okL).length === 5 && 5 * 100 / 20 === k.pct && k.pct !== 5 && has(t[7], '5÷20＝25%', '不是 5%') && has(s, '5÷20＝25%') && bars(s, C.okL).length === 1 && bars(s, C.okL)[0].h === 5, '20 格塗 5 格＝25%'); }

// 每一步停下來時圖上的字（數字卡在上面另外比），一個字都不能錯
{ const AXIS = '50|60|70|80|90|100', WANT = ['最低 52 分|最高 95 分', AXIS + '|每 10 分一組', AXIS + '|70 以上|未滿 80', AXIS + '|80 以上|未滿 90', AXIS + '|2 人|5 人|7 人|4 人|2 人|2＋5＋7＋4＋2＝20', AXIS + '|2 人|5 人|7 人|4 人|2 人|中間沒有空格', AXIS + '|70|70|2 人|4 人|2 人|7 人|5 人|70 放左邊？|未滿 70|不包含 70|✗', AXIS + '|2 人|5 人|7 人|4 人|2 人|全部 20 人|5÷20＝25%|✗ 不是 5%'];
  WANT.forEach((w, i) => { const g = [...draw(i + 1).replace(/<rect [^>]*width="52" height="28"[^>]*\/><text[^>]*>\d+<\/text>/g, '').matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }

// 練習
const [P, Q, R] = S.prac;
{ const { n, all } = P.calc; let a = 0; while (a * all < n * 100) a++; ok(a * all === n * 100 && P.ans[0] === a && a !== n && all - n === 32 && a !== 32 && has(P.why, '20%', '32') && has(P.q, `${all} 人`, `${n} 人`), '練習 1：' + a); }
{ const { n } = Q.calc, good = Q.opts.filter(o => { const m = /^(\d+)～(\d+)$/.exec(o); return m && n >= +m[1] && n < +m[2]; }); ok(good.length === 1 && good[0] === Q.opts[Q.ans] && Q.q.includes('剛好 90 分'), '練習 2：' + good); }
{ const { d, lo, hi } = R.calc, f = (a, b) => d.filter(n => (a ? n >= lo : n > lo) && (b ? n <= hi : n < hi)).length + ' 人'; ok(f(1, 0) === R.opts[R.ans] && f(1, 0) === '3 人' && [f(1, 1), f(0, 1), f(0, 0)].join() === '5 人,4 人,2 人' && [f(1, 1), f(0, 1), f(0, 0)].every(x => R.opts.includes(x) && R.why.includes(x)) && R.q.includes(d.join('、')), '練習 3：' + f(1, 0)); }
console.log(`anim-BL: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
