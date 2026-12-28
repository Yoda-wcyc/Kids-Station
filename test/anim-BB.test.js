// anim-BB.test.js — 🎬 BB 二元一次方程式：從圖上數每一列有幾顆紅球、藍球，加總分數和顆數；解用列舉重找（node 測試/anim-BB.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BB.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BB:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

// 解：0～20 全部試一次
const find = (eqs, f = 0) => { const o = []; for (let x = f; x <= 20; x++) for (let y = f; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; }, str = a => JSON.stringify(a);
ok(str(find(['2x＋y＝8'])) === str(k.sol) && k.sol.length === 5, '5 組解');
ok(str(find(['2x＋y＝8', 'x＋y＝6'])) === str([k.sol[k.hit]]), '兩條都對的只有一組 (2, 4)');
ok(!holds('2x＋y＝8', ...k.bad) && val('2x＋y', ...k.bad) === 10 && holds('x＋y＝6', ...k.bad) && str(k.bad) === str([...k.sol[k.hit]].reverse()), '順序反：10 分，顆數還是 6');
ok(k.more.every(([x, y]) => holds('2x＋y＝8', x, y)) && k.more.some(([x]) => x < 0) && k.more.some(([x]) => x % 1), '沒有限制時的解也要對');

// 把 SVG 攤平：每個圖形換算成畫面上真正的位置；太淡的（不到一半）不算。k＝大小、x y＝中心（文字的 y 是底線）
const flat = s => { const st = [{ x: 0, y: 0, k: 1, o: 1 }], out = []; for (const m of s.matchAll(/<(\/?)(g|text|rect|circle|path)\b([^>]*)>([^<]*)/g)) { if (m[1]) { if (m[2] === 'g') st.pop(); continue; }
  const a = {}; for (const q of m[3].matchAll(/([\w-]+)="([^"]*)"/g)) a[q[1]] = q[2]; const T = Object.assign({}, st[st.length - 1]); T.o *= a.opacity == null ? 1 : +a.opacity;
  for (const q of (a.transform || '').matchAll(/(translate|scale)\(([^)]*)\)/g)) { const n = q[2].split(' ').map(Number); if (q[1] === 'scale') T.k *= n[0]; else { T.x += T.k * n[0]; T.y += T.k * n[1]; } }
  if (m[2] === 'g') { st.push(T); continue; } if (T.o < 0.5 || T.k < 0.5) continue;
  const X = +(a.x || a.cx || 0), Y = +(a.y || a.cy || 0), half = m[2] === 'rect' ? a.width / 2 : a['text-anchor'] === 'start' ? (a.textLength || 0) / 2 : 0;
  out.push({ t: m[2], x: T.x + T.k * (X + half), y: T.y + T.k * Y, k: T.k, o: T.o, s: m[4], a }); } return out; };
const at = s => flat(S.draw({ s }, A.h)), near = (a, b) => Math.abs(a - b) < 1.5, line = L => L.filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.x - b.x).map(e => e.s).join('').replace(/ /g, '');
// 圖：紅球直徑 2 格、藍球 1 格，從左邊一顆接一顆站在地板上 → [紅, 藍, 一共幾格]；還在動就回 null
const row = (L, T) => { const c = L.filter(e => e.t === 'circle' && near(e.y + +e.a.r + 2, T.fl)).map(e => ({ n: e.a.r > T.u / 2 ? 2 : 1, a: (e.x - e.a.r - 2 - T.x0) / T.u, ok: e.k === 1 && e.o === 1 })).sort((p, q) => p.a - q.a); let w = 0; for (const b of c) { if (!b.ok || Math.abs(b.a - w) > 0.01) return null; w += b.n; } return [c.filter(b => b.n === 2).length, c.filter(b => b.n === 1).length, w]; };
const { row: RW, two: TW } = S.geo, tour = (a, b) => { const o = []; for (let s = a; s <= b + 1e-9; s += 0.005) { const r = row(at(s), RW); if (r && r[2] === k.total && str(r) !== o[o.length - 1]) o.push(str(r)); } return o.map(x => JSON.parse(x).slice(0, 2)); };
[[2, 0], [3, 1], [4, 4], [6, 0], [7, 2]].forEach(([s, j]) => { const r = row(at(s), RW); ok(r && str(r) === str([...k.sol[j], 8]) && r[0] * k.pt[0] + r[1] * k.pt[1] === k.total, `第 ${s} 步的球 ${str(r)}`); });
ok(str(tour(2, 4)) === str(k.sol) && str(tour(6.05, 6.73)) === str(k.sol), '一組一組換，5 組都排過、每組都是 8 分 ' + str(tour(2, 4)));
{ const c = at(5).filter(e => e.t === 'circle'), p = at(5).filter(e => e.t === 'path' && /A64 64/.test(e.a.d)); ok(c.length === 7 && c.every(e => near(e.x, RW.x0 + (Math.round((e.x - RW.x0) / RW.u - 0.5) + 0.5) * RW.u) && e.x > RW.x0 + RW.u) && p.length === 1, '第 5 步：半顆紅球＋7 顆藍球'); ok(['(0.5,7)', '(−1,10)'].every(w => line(at(5).filter(e => near(e.y, 132))).includes(w)), '第 5 步的解'); }
// 下面那排：每一張解和它的顆數上下對齊，只有 (2, 4) 是綠的
{ const L = at(7), pr = L.filter(e => near(e.y, 286)), n = L.filter(e => near(e.y, 350)); ok(line(pr) === k.sol.map(q => `(${q.join(',')})`).join(''), '5 張解 ' + line(pr));
  k.sol.forEach(([x, y], i) => { const X = 72 + i * 124, e = n.filter(q => near(q.x, X)), g = L.filter(q => q.t === 'rect' && near(q.x, X) && q.a.fill === C.okL); ok(e.length === 1 && e[0].s === `${x + y} 顆` && g.length === (x + y === k.count ? 1 : 0), `(${x}, ${y}) 的顆數`); }); }
{ const L = at(8), r = [Object.assign({}, TW, { fl: TW.f1 }), TW].map(T => row(L, T)); ok(str(r) === str([[2, 4, 8], [4, 2, 10]]), '順序反的那排凸出 2 分 ' + str(r)); r.forEach((q, i) => { if (!q) return; const y0 = (i ? TW.fl : TW.f1) - 124; ok(line(L.filter(e => near(e.y, y0))) === `(${q[0]},${q[1]})` + (q[2] === k.total ? '✓8分' : '✗2×4＋2＝10分'), `第 8 步第 ${i + 1} 排的字`); }); }
ok(has(t[0], '2x＋y＝8', '一共 8 分') && has(t[1], '(0, 8)') && has(t[2], 'x 多 1', 'y 就少 2', '(1, 6)') && [2, 3, 4].every(i => t[3].includes(`(${k.sol[i].join(', ')})`)) && has(t[4], '5 組') && has(t[5], 'x＋y＝6') && has(t[6], '(2, 4)') && has(t[7], '(4, 2)', '2×4＋2＝10'), '旁白');

// 每一步停下來時，圖上看得到的字一行一行都要一模一樣（由上到下、由左到右）
const lines = s => { const g = []; at(s).filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.y - b.y).forEach(e => { const l = g[g.length - 1]; if (l && near(l[0].y, e.y)) l.push(e); else g.push([e]); }); return g.map(line); };
[
  ['22分', '11分', 'x顆y顆', '2x＋y＝8'],
  ['2x＋y＝8', '11111111', '(0,8)'],
  ['2x＋y＝8', 'x多1y少2', '2', '111111', '(0,8)(1,6)'],
  ['2x＋y＝8', '2222', '(0,8)(1,6)(2,4)(3,2)(4,0)'],
  ['2x＋y＝8', '(0.5,7)(−1,10)……', '1', '1111111', '(0,8)(1,6)(2,4)(3,2)(4,0)', '5組'],
  ['2x＋y＝8x＋y＝6', '11111111', '(0,8)(1,6)(2,4)(3,2)(4,0)', '哪一組兩條都對？'],
  ['2x＋y＝8x＋y＝6', '22', '1111', '(0,8)(1,6)(2,4)(3,2)(4,0)', '8顆7顆6顆5顆4顆'],
  ['(2,4)✓8分', '22', '1111', '(4,2)✗2×4＋2＝10分', '2222', '11']
].forEach((w, i) => ok(str(lines(i + 1)) === str(w), `第 ${i + 1} 步圖上的字 ${str(lines(i + 1))}`));

// 練習
const pair = o => /\((\d+), (\d+)\)/.exec(o).slice(1).map(Number), EQ = [['3x＋y＝11'], ['x＋y＝7', '2x＋y＝10']];
EQ.forEach((e, i) => { const P = S.prac[i], good = P.opts.map((o, j) => e.every(q => P.q.includes(q) && holds(q, ...pair(o))) ? j : -1).filter(j => j >= 0); ok(str(good) === str([P.ans]) && P.opts.every(o => P.why.includes(o) || pair(o).join() === pair(P.opts[P.ans]).join()), `練習 ${i + 1} 只有一個對、每個選項都有說`); });
ok(pair(S.prac[0].opts[3]).reduce((a, b) => a + b) === 11 && pair(S.prac[0].opts[0]).join() === '5,2', '練習 1 錯法：忘了乘 3、順序反');
{ const n = find(['3x＋y＝9']); ok(S.prac[2].q.startsWith('3x＋y＝9') && n.length === 4 && S.prac[2].ans[0] === n.length && n.every(q => S.prac[2].why.includes(`(${q.join(', ')})`)) && n.filter(q => q[0] && q[1]).length === 2, '練習 3：4 組，漏掉有 0 的剩 2 組'); }
{ const v = [3, 9], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(S.prac[2].ans[0]), '練習 3：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BB: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
