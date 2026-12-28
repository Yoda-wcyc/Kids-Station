// anim-BD.test.js — 🎬 BD 代入消去：從圖上量每一條有幾格（x＝3），確認 3x＋盒子＝14、4x−盒子＝7、少 1 還 1；解用列舉重找（node 測試/anim-BD.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BD.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BD:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

const str = a => JSON.stringify(a), find = eqs => { const o = []; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; }, xOf = e => find([e, 'y＝0'])[0][0];
ok(str(find(['y＝2x−1', '3x＋y＝14'])) === str([[k.x, k.y]]) && str(find(['y＝2x−1', '4x−y＝7'])) === str([[k.x, k.y]]), '兩題的解都是 (3, 5)');
['3x＋2x−1＝14', '5x−1＝14', '5x＝15', '4x−(2x−1)＝7', '4x−2x＋1＝7', '2x＝6'].forEach(e => ok(xOf(e) === 3, e));
['4x−2x−1＝7', '2x＝8'].forEach(e => ok(xOf(e) === k.bad[0], '沒加括號 ' + e));
ok(val('2x−1', k.bad[0], 0) === k.bad[1] && val('4x−y', ...k.bad) === 9 && !holds('4x−y＝7', ...k.bad), '沒加括號的 (4, 7) 代回去是 9');

// 把 SVG 攤平：每個圖形換算成畫面上真正的位置；太淡的（不到一半）不算。k＝大小、x y＝中心（文字的 y 是底線）
const flat = s => { const st = [{ x: 0, y: 0, k: 1, o: 1 }], out = []; for (const m of s.matchAll(/<(\/?)(g|text|rect|circle|path)\b([^>]*)>([^<]*)/g)) { if (m[1]) { if (m[2] === 'g') st.pop(); continue; }
  const a = {}; for (const q of m[3].matchAll(/([\w-]+)="([^"]*)"/g)) a[q[1]] = q[2]; const T = Object.assign({}, st[st.length - 1]); T.o *= a.opacity == null ? 1 : +a.opacity;
  for (const q of (a.transform || '').matchAll(/(translate|scale)\(([^)]*)\)/g)) { const n = q[2].split(' ').map(Number); if (q[1] === 'scale') T.k *= n[0]; else { T.x += T.k * n[0]; T.y += T.k * n[1]; } }
  if (m[2] === 'g') { st.push(T); continue; } if (T.o < 0.5 || T.k < 0.5) continue;
  const X = +(a.x || a.cx || 0), Y = +(a.y || a.cy || 0), half = m[2] === 'rect' ? a.width / 2 : a['text-anchor'] === 'start' ? (a.textLength || 0) / 2 : 0;
  out.push({ t: m[2], x: T.x + T.k * (X + half), y: T.y + T.k * Y, k: T.k, o: T.o, s: m[4], a }); } return out; };
const at = s => flat(S.draw({ s }, A.h)), near = (a, b) => Math.abs(a - b) < 1.5, line = L => L.filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.x - b.x).map(e => e.s).join('').replace(/ /g, '');
// 圖：每一條的左右兩端換成格數。b 藍 x、o 橘 1、p 盒子（關著）、h 虛線缺口
const { g1, g2, ht, y1, ay, by } = S.geo;
const bars = (s, g, y) => at(s).filter(e => e.t === 'rect' && +e.a.height === ht && near(e.y, y) && (e.a.fill !== 'none' || e.a['stroke-dasharray'])).map(e => ({ a: Math.round((e.x - e.a.width / 2 - g.x0) / g.u * 100) / 100, n: Math.round(e.a.width / g.u * 100) / 100, c: { [C.blueL]: 'b', [C.priL]: 'o', [C.purL]: 'p', none: 'h' }[e.a.fill] })).sort((p, q) => p.a - q.a);
const show = L => L.map(b => `${b.c}${b.a}-${b.a + b.n}`).join(' ');
[[1.38, g1, y1, 'b0-3 b3-6 b6-9 p9-14', '3x 加一盒 y＝14 格'], [2, g1, y1, 'b0-3 b3-6 b6-9 b9-12 b12-14 h14-15', '盒子＝2x 少 1，一共還是 14 格'], [2.55, g1, y1, 'b0-3 b3-6 b6-9 b9-12 b12-14 o14-15', '補 1 變 15 格'], [3, g1, y1, 'b0-3 b3-6 b6-9 b9-12 b12-15', '15 格＝5 個 3'],
  [4, g2, ay, 'b0-3 b3-6 b6-9 b9-12', '4x＝12 格'], [4, g2, by, 'p7-12', '拿走一盒 5 格，剩 7 格'], [5, g2, by, 'h6-7 b7-9 b9-12', '盒子＝2x 少 1'], [5.42, g2, ay, 'b0-3 b3-6 h6-12', '拿走 2x 剩 6 格'], [5.42, g2, by, 'o6-7 b7-9 b9-12', '多拿的 1'],
  [6, g2, ay, 'b0-3 b3-6 h6-12 o6-7', '還 1，剩 7 格'], [6, g2, by, 'h6-7 b7-9 b9-12', '真正拿走的是 5 格'], [7, g2, ay, 'b0-3 b3-5 h5-6 h6-12', '又多拿 1，剩的不是 7 格'], [7, g2, by, 'o5-6 b6-9 b9-12', '拿走 7 格'], [8, g2, ay, 'b0-3 b3-6 b6-9 b9-12', '12 格'], [8, g2, by, 'p7-12', '拿走 5 格']].forEach(([s, g, y, w, m]) => { const q = show(bars(s, g, y)); ok(q === w, `第 ${s} 步 ${m}：${q}`); });
[[2, g1, 14, '14'], [3, g1, 15, '15'], [4, g2, 7, '剩 7'], [6, g2, 7, '剩 7'], [8, g2, 7, '剩 7']].forEach(([s, g, n, w]) => ok(at(s).some(e => e.t === 'text' && e.s === w && near(e.x, g.x0 + n * g.u / 2)), `第 ${s} 步 ${w} 標在正中間`));
// 最上面那行式子，從左讀到右
[[1, 'y＝2x−1'], [1.45, '3x＋y＝14'], [2, '3x＋2x−1＝14'], [2.25, '5x−1＝14'], [3, '5x＝15'], [4, '4x−y＝7'], [5, '4x−(2x−1)＝7'], [6, '4x−2x＋1＝7'], [7, '4x−2x−1＝7'], [7.68, '4×3−5＝7'], [8, '12−5＝7✓']].forEach(([s, w]) => { const q = line(at(s).filter(e => near(e.y, 58))); ok(q === w && holds(w.replace('✓', ''), k.x, k.y) === (s !== 7), `第 ${s} 步的式子 ${q}`); });
[[3, 'x＝3', 'y＝2×3−1＝5'], [6, '2x＝6', 'x＝3'], [6.7, '2x＝8'], [7, 'x＝4，y＝7', '16−7＝9，不是 7'], [8, 'x＝3', 'y＝2×3−1＝5']].forEach(([s, ...w]) => { const q = at(s).filter(e => e.t === 'text' && near(e.y, 345)).map(e => e.s); ok(str(q) === str(w), `第 ${s} 步最下面 ${q}`); });
ok(has(t[1], '3x＋y＝14') && has(t[2], '5x−1＝14', '5x＝15') && has(t[4], '4x−(2x−1)＝7') && has(t[5], '4x−2x＋1＝7', 'x＝3') && has(t[6], '4x−2x−1＝7', 'x＝4、y＝7', '16−7＝9') && has(t[7], '12−5＝7'), '旁白');

// 每一步停下來時，圖上看得到的字一行一行都要一模一樣（由上到下、由左到右）
const lines = s => { const g = []; at(s).filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.y - b.y).forEach(e => { const l = g[g.length - 1]; if (l && near(l[0].y, e.y)) l.push(e); else g.push([e]); }); return g.map(line); };
[
  ['y＝2x−1', 'xx', '少1'],
  ['3x＋2x−1＝14', '14', 'xxxxx', '少1'],
  ['5x＝15', '15', '33333', 'x＝3y＝2×3−1＝5'],
  ['4x−y＝7', '剩7', 'xxxx', '拿走一盒y', 'y'],
  ['4x−(2x−1)＝7', '剩7', 'xxxx', 'xx', '少1'],
  ['4x−2x＋1＝7', '剩7', 'xx1', '還1xx', '少1', '2x＝6x＝3'],
  ['4x−2x−1＝7', 'xx', '又多拿11xx', 'x＝4，y＝716−7＝9，不是7'],
  ['12−5＝7✓', '剩7', '3333', '拿走一盒y', '5', 'x＝3y＝2×3−1＝5']
].forEach((w, i) => ok(str(lines(i + 1)) === str(w), `第 ${i + 1} 步圖上的字 ${str(lines(i + 1))}`));

// 練習
const [P, Q, R] = S.prac;
ok(has(P.q, 'y＝x＋4', '3x−y＝8') && str(find(['y＝x＋4', '3x−y＝8'])) === str([P.ans]) && ['3x−(x＋4)＝8', '3x−x−4＝8', '2x＝12'].every(e => xOf(e) === 6 && P.why.includes(e)) && xOf('3x−x＋4＝8') === 2 && val('3x−y', 2, 6) === 0, '練習 1');
{ const x = find(['y＝3x−2', '5x−y＝8'])[0][0], good = Q.opts.map((o, i) => holds(o, x, 0) ? i : -1).filter(i => i >= 0); ok(str(good) === str([Q.ans]) && Q.opts.every(o => Q.why.includes(o)), '練習 2 只有一個對'); }
{ const s = find(['x＝y−3', '2x＋y＝9'])[0], w = find(['2y−3＋y＝9', 'x＝y−3'])[0]; ok(R.opts[R.ans] === `(${s.join(', ')})` && R.opts.includes(`(${w.join(', ')})`) && R.opts.includes(`(${s[1]}, ${s[0]})`) && R.opts.filter(o => { const p = o.match(/\d+/g).map(Number); return holds('x＝y−3', ...p) && holds('2x＋y＝9', ...p); }).length === 1, '練習 3：錯的是沒加括號、順序反'); }
{ const v = [4, 3, 8], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(P.ans.every(a => !pr.includes(a)), '練習 1 的兩格：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BD: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
