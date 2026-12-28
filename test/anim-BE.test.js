// anim-BE.test.js — 🎬 BE 聯立應用：從圖上量長方形的寬、高、面積換回張數和錢；張數用 0～10 一個一個試（node 測試/anim-BE.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BE.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BE:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

const str = a => JSON.stringify(a), mix = (n, f) => { const o = []; for (let x = 0; x <= n; x++) if (f(x, n - x)) o.push([x, n - x]); return o; };
ok(str(mix(10, (x, y) => holds('50x＋30y＝440', x, y))) === str([[k.x, k.y]]) && str([k.x, k.y]) === '[7,3]', '10 張裡面只有 7 和 3 剛好 440 元');
ok(!mix(10, (x, y) => holds('50x＋30y＝10', x, y)).length, '50x＋30y＝10 找不到答案');
ok(k.sum - k.price[1] * k.n === 140 && 140 / (k.price[0] - k.price[1]) === k.x, '切一刀：多出 140，每張多 20');
k.price.forEach(p => ok(![k.x, k.y].includes(140 / p) && ![k.x, k.y].includes(300 / p), `除錯數字（÷${p}）不會剛好算對`));

// 圖：長方形換回張數 × 元
const rects = (s, c) => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="([^"]+)"/g)].filter(m => m[5] === c).map(m => ({ x: (m[1] - k.x0) / k.u, w: m[3] / k.u, yen: m[4] / k.v, base: Math.round(+m[2] + +m[4]) })), area = L => Math.round(L.reduce((n, r) => n + r.w * r.yen, 0));
{ const s = draw(4), a = rects(s, C.priL), b = rects(s, C.blueL); ok(a.length === 1 && b.length === 1 && a[0].w === 7 && a[0].yen === 50 && b[0].w === 3 && b[0].yen === 30 && b[0].x === 7 && a[0].base === k.y0 + 22 && b[0].base === k.y0 + 22 && area(a) + area(b) === 440, '第 5 步：7×50 和 3×30，一共 440'); }
{ const s = draw(7), a = rects(s, C.priL).pop(), b = rects(s, C.blueL).pop(); ok(area([b]) === 300 && b.w === 10 && area([a]) === 140 && Math.abs(a.yen - 20) < 0.01 && a.w === 7 && area([a]) + area([b]) === 440, '第 8 步：下面 300、上面 140'); const cell = rects(s, 'none').filter(r => Math.abs(r.w - 1) < 0.01 && Math.abs(r.yen - 20) < 0.01), num = (s.match(/>[1-7]<(?=\/text)/g) || []).map(m => +m[1]); ok(cell.length === 7 && cell.every((r, i) => Math.abs(r.x - i) < 0.01) && str(num.slice(0, 7)) === '[1,2,3,4,5,6,7]' && has(s, '>20<') && Math.abs(cell.reduce((n, r) => n + r.yen, 0) - area([a])) < 0.1, '上面分成並排的 7 張，寫 1～7，每張高 20 元，加起來 140'); }
ok((draw(0).match(/>？</g) || []).length === k.n, '第 1 步 10 張票');
// 式子上下對齊（兩條的 ＋、＝、項的正中間）
{ const at = (s, w) => [...s.matchAll(/<text x="([\d.]+)" y="(42|94)"[^>]*textLength="([\d.]+)"[^>]*>([^<]+)</g)].filter(m => w.includes(m[4])).map(m => Math.round(+m[1] + m[3] / 2)); [['x', '50x'], ['＋'], ['y', '30y'], ['＝'], ['10', '440']].forEach(w => { const p = at(draw(4), w); ok(p.length === 2 && p[0] === p[1], `${w} 對齊 ${p}`); }); }
ok((draw(5).match(/>元</g) || []).length === 3 && has(draw(5), '>10 張<', '>50x<') && has(draw(8), '>50×7<', '>30×3<', '>350<', '>90<'), '第 6、9 步的字');
ok(has(t[0], '50 元', '30 元', '10 張', '440 元') && has(t[3], 'x＋y＝10') && has(t[4], '50x＋30y＝440') && has(t[5], '50x＋30y＝10') && has(t[6], '30×10＝300', '440−300＝140') && has(t[7], '140÷20＝7', 'x＝7', 'y＝10−7＝3') && has(t[8], '7＋3＝10', '50×7＋30×3＝350＋90＝440'), '旁白');

// 練習
// 每一步停下來時，圖上的算式、結論和標籤要一字不差（跟旁白對過）
[
  '全票 50 元|學生票 30 元|10 張|440 元|？|？|？|？|？|？|？|？|？|？',
  '全票 50 元|學生票 30 元|10 張|440 元|x 張|y 張',
  '50|元|30 元|x 張|y 張|寬＝張數|高＝單價|面積＝錢',
  '50|元|30 元|x 張|y 張|10 張|x|＋|y|＝|10|管張數|寬＝張數|高＝單價|面積＝錢',
  '50|元|30 元|10 張|50x|30y|x|＋|y|＝|10|管張數|50x|＋|30y|＝|440|管錢|面積＝錢',
  '50|元|30 元|10 張|50x|30y|元|元|x|＋|y|＝|10|管張數|50x|＋|30y|＝|10|管錢|✗|錢≠張數',
  '30 元|10 張|30×10＝300|140 元|x|＋|y|＝|10|管張數|50x|＋|30y|＝|440|管錢|440−300|＝140',
  '1|2|3|4|5|6|7|20|元|30 元|x＝7|y＝3|30×10＝300|x|＋|y|＝|10|管張數|50x|＋|30y|＝|440|管錢|140÷20＝7|10−7＝3',
  '50|元|30 元|x＝7|y＝3|350|90|7|＋|3|＝|10|管張數|50×7|＋|30×3|＝|440|管錢|✓|✓|350＋90|＝440'
].forEach((want, i) => { const got = [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|'); ok(got === want, `第 ${i + 1} 步圖上的字：${got}`); });

const [P, Q, R] = S.prac, c = P.calc;
ok(str(mix(c.n, (x, y) => c.price[0] * x + c.price[1] * y === c.sum)) === str([P.ans]) && c.price[0] * P.ans[1] + c.price[1] * P.ans[0] === 160 && has(P.why, '15x＋10y＝140', '4 枝筆，橡皮擦 8 個', '120＋40＝160') && [...c.price, c.n, c.sum].every(n => P.q.includes(String(n))), '練習 1：筆 4、橡皮擦 8；對調要 160 元');
{ const d = Q.calc, real = mix(d.n, (x, y) => 10 * x + 5 * y === d.sum); ok(real.length === 1, '練習 2 有解'); const good = Q.opts.map((o, i) => o.slice(2, -2).split(';').every(e => holds(e, ...real[0])) ? i : -1).filter(i => i >= 0); ok(str(good) === str([Q.ans]), '練習 2 只有一組式子對 ' + str(real)); }
{ const r = mix(R.calc.n, (rab, hen) => 4 * rab + 2 * hen === R.calc.legs), extra = R.calc.legs - 2 * R.calc.n; ok(r.length === 1 && R.opts[R.ans] === `${r[0][0]} 隻` && extra === 12 && R.q.includes(`少算 ${extra} 隻腳`) && [extra / 4, extra, r[0][1]].every(n => R.opts.includes(`${n} 隻`)), '練習 3 ' + str(r)); }
{ const v = [...c.price, c.n, c.sum], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(P.ans.every(a => !pr.includes(a)), '練習 1 的兩格：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BE: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
