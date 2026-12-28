// anim-BM.test.js — 🎬 BM 中位數和平均數：從圖上長條的高換回錢數、補平後真的一樣高；中位數用「一次去掉最大和最小」重算（node 測試/anim-BM.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BM.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BM:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.3) => Math.abs(a - b) < e;
// 中位數：不排序，一直拿掉一個最大、一個最小；平均：一塊一塊從最多的搬給最少的，搬到一樣多
const med = d => { const a = d.slice(); while (a.length > 2) { a.splice(a.indexOf(Math.max(...a)), 1); a.splice(a.indexOf(Math.min(...a)), 1); } return a.length === 1 ? a[0] : (a[0] + a[1]) / 2; };
const level = d => { const a = d.slice(); for (let i = 0; i < 1e5; i++) { const x = a.indexOf(Math.max(...a)), y = a.indexOf(Math.min(...a)); if (a[x] === a[y]) return a[0]; a[x]--; a[y]++; } return NaN; };
const raw = d => d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2;   // 錯法：沒排序就看中間
const big = k.d.slice(0, 4).concat(k.big);
ok(med(k.d) === 130 && level(k.d) === 140 && k.med === 130 && k.av === 140 && has(t[0], '130') && has(t[1], '140'), '130、140');
ok(med(big) === 130 && level(big) === 240 && k.av2 === 240 && big.filter(n => n < 240).length === 4 && has(t[2], '200 改成 700', '130') && has(t[3], '140 跳到 240', '4 個人') && has(t[4], '130', '240'), '改成 700：130、240');

const bars = (s, f) => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.-]+)" width="64" height="([\d.]+)" rx="0" fill="([^"]*)"/g)].filter(m => !f || f.includes(m[4])).map(m => ({ x: +m[1] + 32, y: +m[2], h: +m[3], f: m[4] }));
const vals = (s, u) => bars(s).map(b => Math.round(b.h / u));
ok(vals(draw(1), k.u1).join() === k.d.join() && bars(draw(1)).every(b => near(b.y + b.h, k.base)) && [3, 4, 5].every(i => vals(draw(i), k.u2).join() === big.join()), '長條的高照比例 ' + vals(draw(1), k.u1) + '｜' + vals(draw(3), k.u2));
ok([1, 3].every(i => { const b = bars(draw(i)); return b.filter(q => q.f === C.paper).length === 4 && b[2].f === C.priL; }), '兩邊各劃掉 2 個，剩中間');
// 補平：每一根加起來都是 140；搬出去的＝補進來的
{ const o = {}; bars(draw(2)).forEach(b => { o[b.x] = (o[b.x] || 0) + b.h / k.u1; }); ok(Object.keys(o).length === 5 && Object.values(o).every(n => near(n, 140, 0.2)), '補平後 5 根都是 140：' + Object.values(o));
  const b0 = {}; bars(S.draw({ p: 1.25 }, A.h)).forEach(b => { b0[b.x] = (b0[b.x] || 0) + Math.round(b.h / k.u1); }); ok(Object.values(b0).join() === k.d.join(), '搬之前是原本的錢數'); }
{ const y = i => +new RegExp('<line x1="70" y1="([\\d.]+)" x2="600"').exec(draw(i))[1]; ok(near((k.base - y(2)) / k.u1, 140) && near((k.base - y(4)) / k.u2, 240) && has(draw(4), '>平均 240<', '(100＋120＋130＋150＋700)÷5＝240'), '平均線的高'); }

// 6 個數
ok(k.r.join() === '8,3,5,9,3,6' && med(k.r) === 5.5 && k.med2 === 5.5 && raw(k.r) === 7 && k.bad === 7 && med([...new Set(k.r)]) === 6 && has(t[5], '8、3、5、9、3、6', '算出 7') && has(t[6], '3、3、5、6、8、9') && has(t[7], '(5＋6)÷2＝5.5'), '5.5；沒排順序是 7、漏寫一個 3 是 6');
const cards = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="76" height="70" rx="10" fill="([^"]*)" stroke="[^"]*" stroke-width="3"[^>]*\/><text [^>]*>(\d)<\/text>/g)].map(m => ({ x: +m[1], y: +m[2], f: m[3], n: +m[4] })), row = c => c.slice().sort((a, b) => a.x - b.x);
ok(row(cards(draw(6))).map(c => c.n).join() === k.r.join() && row(cards(draw(6))).filter(c => c.f === C.noL).map(c => c.n).join() === '5,9' && has(draw(6), '(5＋9)÷2＝7', '還沒排順序 ✗'), '第 6 步原本的順序，紅的是 5、9');
{ const a = row(cards(draw(7))), b = row(cards(draw(8))); ok(a.length === 6 && a.every((c, i) => !i || c.n >= a[i - 1].n && near(c.x - a[i - 1].x, 96)) && b.filter(c => c.f === C.priL).map(c => c.n).join() === '5,6' && b.filter(c => c.f === C.paper).map(c => c.n).join() === '3,3,8,9', '排好、兩邊各劃掉 2 個，剩 5 和 6'); }
{ let bad = 0; for (let p = 6; p <= 7; p += 0.004) { const c = cards(S.draw({ p }, A.h)); if (c.length !== 6) bad++; c.forEach((a, i) => c.slice(i + 1).forEach(b => { if (Math.abs(a.x - b.x) < 75 && Math.abs(a.y - b.y) < 69) bad++; })); } ok(!bad, '搬的途中卡片不重疊：' + bad); }

// 每一步停下來時，圖上的算式和結論字要一字不差（同一行分色的算式先接起來；純數字另外驗）
const lines = s => [...s.replace(/<\/text><\/g><g><text [^>]*>/g, '').matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).filter(x => /[＜＞≤≥＝✓✗\u4e00-\u9fff]/.test(x)).join('｜');
const SAYS = [
  '中位數',
  '平均 140',
  '中位數還是 130',
  '平均 240｜(100＋120＋130＋150＋700)÷5＝240',
  '✓ 中位數 130 比較準｜平均 240 被拉走了平均 240',
  '(5＋9)÷2＝7｜還沒排順序 ✗',
  '小｜大｜由小排到大｜兩個 3',
  '小｜大｜正中間有兩個｜(5＋6)÷2＝5.5'
], NUMS = ['100,120,130,150,200', '140,140,140,140,140', '100,120,130,150,700', '100,120,130,150,700', '100,120,130,150,700', '', '', ''];
SAYS.forEach((w, i) => { const s = draw(i + 1), m = [...s.matchAll(/font-size="36"[^>]*>(−?[\d.]*x?)</g)].map(x => x[1]).join(); ok(lines(s) === w && m === NUMS[i], `第 ${i + 1} 步圖上的字：${lines(s)}（${m}）`); });
ok(SAYS.length === S.steps.length, '每一步都有驗');
// 練習
const [P, Q, R] = S.prac;
{ const d = P.calc.d; ok(P.opts[P.ans] === String(med(d)) && raw(d) === 4.5 && raw(d) !== med(d) && P.opts.includes('4.5') && ['6', '7'].every(x => P.opts.includes(x)) && P.q.includes(d.join('、')) && has(P.why, '6.5', '4.5'), '練習 1：' + med(d)); }
{ const d = Q.calc.d, e = d.slice(0, 4).concat(Q.calc.to); ok(med(d) === 14 && med(e) === 14 && level(d) === 15 && level(e) === 25 && Q.opts[Q.ans] === '平均數變大，中位數不變' && has(Q.why, '14', '15', '25') && has(Q.q, d.join('、'), '改成 71'), '練習 2'); }
{ const d = R.calc.d; ok(med(d) === R.ans[0] && raw(d) === 4 && d.reduce((a, b) => a + b) * 10 / 5 === 88 && has(R.why, '4、6、8、11、15', '8.8') && R.q.includes(d.join('、')), '練習 3：' + med(d)); }
console.log(`anim-BM: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
