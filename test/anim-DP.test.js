// anim-DP.test.js — 🎬 DP 拋物線平移：把圖上的曲線量回坐標、逐點找最低最高、每個點平移、練習逐點代（node 測試/anim-DP.test.js）
'use strict';
const path = require('path');
const A = require(path.join(__dirname, '..', 'math', 'anim.js')), S = require(path.join(__dirname, '..', 'math', 'anim', 'DP.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DP:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => flat(S.draw(A.stateAt(S, i - 1), A.h));
const flat = s => s.replace(/<g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(1\.000\)"><circle cx="0" cy="0"/g, '<g><circle cx="$1" cy="$2"');   // 彈出來的圓點：位置寫在外層
const near = (a, b, e) => Math.abs(a - b) <= (e || 0.02), at = (s, a) => (new RegExp(` ${a}="([^"]*)"`).exec(s) || [])[1];
const back = (P, x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u];
const dots = (i, P, f) => (draw(i).match(/<circle [^>]*>/g) || []).filter(c => at(c, 'stroke') === f || at(c, 'fill') === f).map(c => back(P, +at(c, 'cx'), +at(c, 'cy')));
const curves = (i, P) => (draw(i).match(/<path [^>]*>/g) || []).filter(p => (at(p, 'd').match(/L/g) || []).length > 30).map(p => ({ c: at(p, 'stroke'), dash: !!at(p, 'stroke-dasharray'), pt: at(p, 'd').slice(1).split(/[ML]/).map(q => back(P, ...q.split(' ').map(Number))) }));
// 圖上的曲線＝把 y＝a x² 的每個點搬 (dx, dy)？
const moved = (cv, a, dx, dy) => cv.pt.every(([x, y]) => near(y, a * (x - dx) * (x - dx) + dy, 0.12));
const tip = (cv, s) => cv.pt.reduce((m, p) => s * p[1] > s * m[1] ? p : m);   // s＝1 最高、−1 最低
const f1 = x => (x - 3) * (x - 3), f2 = x => f1(x) + 2, f3 = x => -2 * (x + 1) * (x + 1) + 5;
const scan = (f, s) => { let b = null; for (let i = -1000; i <= 1000; i++) if (b === null || s * f(i / 100) > s * f(b)) b = i / 100; return [b, f(b)]; };   // 一點一點找最高／最低

ok(scan(f1, -1).join() === '3,0' && scan(f2, -1).join() === '3,2' && scan(f3, 1).join() === '-1,5', '逐點找：頂點 (3,0)、(3,2)、(−1,5)');
ok(f1(-3) === 36 && f3(1) !== 5, '錯法：x＝−3 得 36、(1, 5) 不在第二條上');
{ const c = curves(1, k.p1)[0]; ok(moved(c, 1, 0, 0) && near(tip(c, -1)[0], 0, 0.05), '第 1 步 y＝x²'); }
{ const c = curves(2, k.p1).find(x => x.c === C.no); ok(moved(c, 1, -3, 0) && near(dots(2, k.p1, C.no)[0][0], -3), '第 2 步錯的在左邊 −3'); }
ok(dots(3, k.p1, C.pur).length === 1 && dots(3, k.p1, C.pur).every(p => near(p[0], 3) && near(p[1], 0)), '第 3 步頂點停在 (3, 0)');
{ const c = curves(4, k.p1).find(x => x.c === C.pur), g = dots(4, k.p1, C.pri), o = dots(4, k.p1, C.pur); ok(moved(c, 1, 3, 0), '第 4 步往右 3'); ok([[2, 4], [0, 0], [-1, 1]].every(([x, y]) => g.some(p => near(p[0], x) && near(p[1], y)) && o.some(p => near(p[0], x + 3) && near(p[1], y)) && f1(x + 3) === y), '三個點都往右 3、都在新的線上'); }
{ const c = curves(5, k.p1).find(x => x.c === C.pur && !x.dash), T = tip(c, -1); ok(moved(c, 1, 3, 2) && near(T[0], 3, 0.06) && near(T[1], 2, 0.03), '第 5 步頂點 (3, 2) ' + T); }
{ const d = dots(6, k.p1, C.pur), fold = curves(6, k.p1).find(c => c.c === C.ok && !c.dash), ys = k.xs.map(f2); ok(ys.join('、') === '6、3、2、3、6' && t[5].includes(`y 是 ${ys.join('、')}`) && k.xs.every((x, i) => d.some(p => near(p[0], x) && near(p[1], ys[i]))) && ys.join() === ys.slice().reverse().join() && Math.min(...ys) === 2 && k.xs[ys.indexOf(2)] === 3 && k.xs.every((x, i) => draw(6).includes(`>(${x}, ${ys[i]})</text>`)), '第 6 步列表 ' + ys); ok(moved(fold, 1, 3, 2) && fold.pt.every(p => p[0] > 2.98) && Math.max(...fold.pt.map(p => p[0])) > 5.4, '第 6 步左半邊摺過去，剛好蓋在右半邊'); }
{ const cv = curves(7, k.p1), a = cv.find(x => x.c === C.pri && !x.dash), b = cv.find(x => x.c === C.pur), y = (c, x) => c.pt.reduce((m, p) => Math.abs(p[0] - x) < Math.abs(m[0] - x) ? p : m); ok(moved(a, 1, 3, 2) && moved(b, 1, 3, 2) && [1, 2, 3, 4, 5].every(x => near(y(a, x)[1], y(b, x)[1], 0.05)), '第 7 步兩條疊在一起'); }
[8, 9].forEach(i => { const c = curves(i, k.p2).find(x => x.c === C.blue), T = tip(c, 1); ok(moved(c, -2, -1, 5) && near(T[0], -1, 0.05) && near(T[1], 5, 0.03), `第 ${i} 步頂點 (−1, 5) ` + T); });
ok(dots(9, k.p2, C.ok).some(p => near(p[0], -1) && near(p[1], 5)) && dots(8, k.p2, C.no).some(p => near(p[0], 1) && near(p[1], 5)) && !near(f3(1), 5), '第 9 步停在最高點；第 8 步 (1, 5) 是錯的');
ok(t[1].includes('＝36') && t[3].includes('本來 x＝2，現在要 x＝5') && t[4].includes('(3, 2)') && t[7].includes('(−1, 5)，不是 (1, 5)') && t[8].includes('最大值 5'), '旁白的數字');

// 第 8、9 步從頭抽到尾：圖上寫哪一條式子，藍色實線就要是那一條（完整的式子 → 頂點 (−1, 5)）
{ const seen = [0, 0, 0], V = [[0, 0], [-1, 0], [-1, 5]];
  for (let j = 710; j <= 900; j++) {
    const s = S.draw({ p: j / 100 }, A.h), i = s.includes('>＋5<') ? 2 : s.includes('>y＝−2(x＋1)<') ? 1 : s.includes('>y＝−2x<') ? 0 : -1;
    const cv = (s.match(/<path [^>]*>/g) || []).filter(p => at(p, 'stroke') === C.blue && !at(p, 'stroke-dasharray') && (at(p, 'd').match(/L/g) || []).length > 30).map(p => ({ pt: at(p, 'd').slice(1).split(/[ML]/).map(q => back(k.p2, ...q.split(' ').map(Number))) }));
    if (i < 0 || !cv.length) continue;
    seen[i]++; ok(cv.every(c => moved(c, -2, ...V[i])), `p＝${j / 100}：式子的頂點是 (${V[i]})，藍實線卻不是`);
  }
  let five = 0;   // 第 5 步也一樣：＋2 出現時，紫色實線的頂點要在 (3, 2)
  for (let j = 406; j <= 500; j++) {
    const s = S.draw({ p: j / 100 }, A.h), i = s.includes('>＋2<') ? 2 : 0, cv = (s.match(/<path [^>]*>/g) || []).filter(p => at(p, 'stroke') === C.pur && !at(p, 'stroke-dasharray') && (at(p, 'd').match(/L/g) || []).length > 30).map(p => ({ pt: at(p, 'd').slice(1).split(/[ML]/).map(q => back(k.p1, ...q.split(' ').map(Number))) }));
    if (cv.length) { five += i / 2; ok(cv.every(c => moved(c, 1, 3, i)), `p＝${j / 100}：第 5 步的式子和紫實線對不起來`); }
  }
  ok(five > 8, '第 5 步有抽到完整式子 ' + five);
  ok(seen.every(x => x > 8), '三條式子都有配到藍實線 ' + seen); }

// 圖上的字（照畫的順序，根號記成 √）要跟該有的一模一樣：每一步停下來驗一次，演到一半（p＝0.5、1.5…）再驗一次
{ const want = [
    'x|y|O|−2|2|4|6|2|4|6|8|？|？|y＝x|2|頂點 (0, 0)|y＝(x−3)|2|左？右？',
    'x|y|O|−2|2|4|6|2|4|6|8|往左 3 ✗|代 x＝−3|(−3−3)|2|＝(−6)|2|＝36|不是 0',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝(x−3)|2|x＝3|x−3＝0|頂點|(3, 0)',
    'x|y|O|−2|2|4|6|2|4|6|8|y 要是 4|本來|x＝2|現在|x＝5|都要多 3|往右 3',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝(x−3)|2|＋2|往上 2|頂點|(3, 2)',
    'x|y|O|−2|2|4|6|2|4|6|8|(1, 6)|(2, 3)|(3, 2)|(4, 3)|(5, 6)|對稱軸 x＝3|最小值 2',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝x|2|y＝(x−3)|2|＋2|a 都是 1|胖瘦不變',
    'x|y|−4|4|4|y＝−2(x＋1)|2|＋5|x＋1＝0|x＝−1|頂點 (−1, 5)|(1, 5) ✗',
    'x|y|−4|4|4|y＝−2(x＋1)|2|＋5|開口向下|x＝−1 最高|最大值 5'
  ], half = [
    'x|y|O|−2|2|4|6|2|4|6|8|y＝x|2|頂點 (0, 0)',
    'x|y|O|−2|2|4|6|2|4|6|8|往左 3？|代 x＝−3|(−3−3)|2',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝(x−3)|2|x＝0|x−3＝−3',
    'x|y|O|−2|2|4|6|2|4|6|8|y 要是 4|本來|x＝2|現在|x＝5|都要多 3',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝(x−3)|2|往上 2',
    'x|y|O|−2|2|4|6|2|4|6|8|(1, 6)|(2, 3)|(3, 2)|(4, 3)|(5, 6)',
    'x|y|O|−2|2|4|6|2|4|6|8|y＝x|2|y＝(x−3)|2|＋2',
    'x|y|−4|4|4|y＝−2(x＋1)|2|x＋1＝0|x＝−1',
    'x|y|−4|4|4|y＝−2(x＋1)|2|＋5|開口向下|x＝−1 最高'
  ], see = st => [...S.draw(st, A.h).matchAll(/<text[^>]*>([^<]*)<|<path d=\"M[\d. -]+L[\d. -]+L[\d. -]+L[\d. -]+H[\d.]+\"/g)].map(m => m[1] == null ? '√' : m[1]).join('|');
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(see(A.stateAt(S, i)) === w, `第 ${i + 1} 步圖上的字：${see(A.stateAt(S, i))}`));
  half.forEach((w, i) => ok(see({ p: i + 0.5 }) === w, `第 ${i + 1} 步演到一半的字：${see({ p: i + 0.5 })}`)); }

// 練習
const [P1, P2, P3] = S.prac, num = s => +s.replace('−', '-');
{ const { a, h, k: q } = P1.calc, v = scan(x => a * (x - h) * (x - h) + q, -1), pt = P1.opts.map(o => /^\((.+), (.+)\)$/.exec(o).slice(1).map(num)); ok(pt[P1.ans].join() === v.join() && pt.filter(p => p.join() === v.join()).length === 1 && P1.q.includes('y＝2(x−4)^{2}−1') && P1.opts.every(o => P1.why.includes(o)) && a * (-4 - h) !== 0, '練習 1 頂點 ' + v); }
{ const eq = P2.opts.map(o => { const m = /^y＝\(x([＋−])(\d)\)\^\{2\}([＋−])(\d)$/.exec(o); return x => (x + (m[1] === '＋' ? 1 : -1) * m[2]) ** 2 + (m[3] === '＋' ? 1 : -1) * m[4]; }), { dx, dy } = P2.calc;
  const hit = eq.map(f => [-3, -2, -1, 0, 1, 2, 3].every(x => f(x + dx) === x * x + dy)); ok(hit.filter(Boolean).length === 1 && hit[P2.ans] && P2.opts.every(o => P2.why.includes(o)), '練習 2：x² 的每個點搬過去都在線上 ' + hit); }
{ const { a, h, k: q } = P3.calc, v = scan(x => a * (x - h) * (x - h) + q, 1); ok(v[1] === P3.ans[0] && v[0] !== v[1] && P3.why.includes(`寫 ${v[0]} 是`) && P3.q.includes('−(x−2)^{2}＋7'), '練習 3 最大值 ' + v); }
console.log(`anim-DP: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
