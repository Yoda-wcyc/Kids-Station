// anim-BC.test.js — 🎬 BC 加減消去：從圖上數每張收據剩幾瓶果汁、幾個麵包，再用價錢加回去；解用列舉重找（node 測試/anim-BC.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BC.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BC:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

const str = a => JSON.stringify(a), find = eqs => { const o = []; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; };
ok(str(find(['2x＋3y＝17', '2x＋y＝11'])) === str([k.ans]) && str(find(['2x＋3y＝17', 'x＋2y＝10'])) === str([k.ans]) && str(find(['2x＋4y＝20', '2x＋3y＝17'])) === str([k.ans]), '兩題的解都是 (4, 3)，乘 2 不會改變解');
ok(str(find(['2x＋2y＝10', '2x＋3y＝17'])) === str([k.wrong]) && !holds('x＋2y＝10', ...k.wrong), '只乘果汁：算出 (−2, 7)，放回原式不對');
ok(8 - 2 !== k.ans[0] && 6 - 2 !== k.ans[1], '2x＝8、2y＝6 用減的不會剛好算對');

// 把 SVG 攤平：每個圖形換算成畫面上真正的位置；太淡的（不到一半）不算。k＝大小、x y＝中心（文字的 y 是底線）
const flat = s => { const st = [{ x: 0, y: 0, k: 1, o: 1 }], out = []; for (const m of s.matchAll(/<(\/?)(g|text|rect|circle|path)\b([^>]*)>([^<]*)/g)) { if (m[1]) { if (m[2] === 'g') st.pop(); continue; }
  const a = {}; for (const q of m[3].matchAll(/([\w-]+)="([^"]*)"/g)) a[q[1]] = q[2]; const T = Object.assign({}, st[st.length - 1]); T.o *= a.opacity == null ? 1 : +a.opacity;
  for (const q of (a.transform || '').matchAll(/(translate|scale)\(([^)]*)\)/g)) { const n = q[2].split(' ').map(Number); if (q[1] === 'scale') T.k *= n[0]; else { T.x += T.k * n[0]; T.y += T.k * n[1]; } }
  if (m[2] === 'g') { st.push(T); continue; } if (T.o < 0.5 || T.k < 0.5) continue;
  const X = +(a.x || a.cx || 0), Y = +(a.y || a.cy || 0), half = m[2] === 'rect' ? a.width / 2 : a['text-anchor'] === 'start' ? (a.textLength || 0) / 2 : 0;
  out.push({ t: m[2], x: T.x + T.k * (X + half), y: T.y + T.k * Y, k: T.k, o: T.o, s: m[4], a }); } return out; };
const at = s => flat(S.draw({ s }, A.h)), near = (a, b) => Math.abs(a - b) < 1.5, line = L => L.filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.x - b.x).map(e => e.s).join('').replace(/ /g, '');
// 圖：每張收據上還在的東西（第 3 排＝橫線下面剩的）
const { jx, bx, bx1, col, top: TOP, base: BASE } = S.geo;
const goods = (L, r) => { const o = []; L.forEach((e, i) => { const j = e.t !== 'path' ? '' : /^M-20 27/.test(e.a.d) ? 'x' : /^M-22 22/.test(e.a.d) ? 'y' : ''; if (j && !e.a['stroke-dasharray'] && near(e.y, TOP[r])) o.push([e.x, j, L[i + 1].s]); }); return o; };
const cnt = (L, r) => { const a = goods(L, r); ok(new Set(a.map(q => q[0])).size === a.length && (r > 1 || a.every(([x, j]) => (j === 'x' ? jx : bx.concat(bx1)).includes(x))), '每個東西一格、放在自己的直行'); return ['x', 'y'].map(w => a.filter(q => q[1] === w).length); };
const pay = ([x, y]) => x * k.ans[0] + y * k.ans[1], WANT = { 1: [[2, 3], [2, 1], [0, 0]], 2: [[2, 3], [2, 1], [0, 0]], 3: [[0, 2], [0, 0], [0, 2]], 5: [[1, 2], [2, 3], [0, 0]], 6: [[2, 4], [2, 3], [0, 0]], 7: [[2, 2], [2, 3], [0, 0]], 8: [[0, 1], [0, 0], [0, 1]] };
Object.keys(WANT).forEach(i => { const w = [0, 1, 2].map(r => cnt(at(+i), r)); ok(str(w) === str(WANT[i]), `第 ${i} 步的東西 ` + str(w)); });
// 式子：每一塊的正中間要在自己的直行上，連起來讀
const eq = (s, r) => { const L = at(s).filter(e => e.t === 'text' && near(e.y, BASE[r]) && e.s !== '✓' && e.s !== '元'); return col.map(c => { const m = L.filter(e => Math.abs(e.x - c) < 1.5).map(e => e.s); ok(m.length < 2, `第 ${s} 步同一格疊了 ${m}`); return m[0] || ''; }).join(''); };
[[2, 0, '2x＋3y＝17'], [2, 1, '2x＋y＝11'], [3, 2, '2y＝6'], [4, 1, '2x＋3＝11'], [3.7, 2, '2x＝8'], [5, 0, 'x＋2y＝10'], [5, 1, '2x＋3y＝17'], [6, 0, '2x＋4y＝20'], [6, 1, '2x＋3y＝17'], [8, 2, 'y＝3'], [9, 0, '4＋6＝10'], [9, 1, '2×4＋3×3＝17']].forEach(([s, r, w]) => ok(eq(s, r) === w && holds(w, ...k.ans), `第 ${s} 步第 ${r + 1} 排 ${eq(s, r)}`));
// 收據上的錢＝東西的價錢；只乘果汁的那張對不起來
[[1, 0], [1, 1], [2, 0], [2, 1], [5, 0], [5, 1], [6, 0], [6, 1]].forEach(([s, r]) => ok(+/(\d+)$/.exec(eq(s, r))[1] === pay(cnt(at(s), r)), `第 ${s} 步第 ${r + 1} 張的錢`));
ok([3, 8].every(s => +/(\d+)$/.exec(eq(s, 2))[1] === pay(cnt(at(s), 2))), '剩下的錢＝剩下的東西');
{ const sm = s => at(s).filter(e => e.t === 'text').map(e => e.s); ok(eq(7, 0) === '2x＋2y＝10' && pay(cnt(at(7), 0)) === 14 && sm(7).includes('沒×2') && sm(7).includes(`y＝${k.wrong[1]}`) && sm(7).includes('x＝−2') && ['−y', '−7'].every(w => sm(6.5).includes(w)), '第 7 步：2 瓶 2 個應該是 14 元，不是 10 元；上減下是 −y＝−7'); ok(sm(3).includes('y＝3') && sm(4).includes('x＝4') && sm(9).includes('x＝4') && sm(9).includes('y＝3') && sm(9).filter(w => w === '✓').length === 2, '答案'); ok(['17−11', '11−3', '20−17'].every((w, i) => sm([2.55, 3.45, 7.65][i]).includes(w)), '中間的減法'); }
[0, 1].forEach(r => { const p = goods(at(9), r); ok(p.reduce((n, q) => n + +q[2], 0) === k.two[r][2] && p.every(q => q[2] === (q[1] === 'x' ? '4' : '3')), `第 9 步價錢加起來 ${str(p)}`); });
ok(has(t[2], '2 個麵包 6 元', 'y＝3') && has(t[3], '2x＋3＝11', '2x＝8', 'x＝4') && holds('2x＋3＝11', 4, 0) && has(t[5], '2x＋4y＝20') && has(t[6], 'y＝7', 'x＝−2') && has(t[7], '20−17＝3') && has(t[8], 'x＋6＝10', 'x＝4') && holds('x＋6＝10', 4, 0), '旁白');

// 每一步停下來時，圖上看得到的字一行一行都要一模一樣（由上到下、由左到右）
const lines = s => { const g = []; at(s).filter(e => e.t === 'text' && e.s.trim()).sort((a, b) => a.y - b.y).forEach(e => { const l = g[g.length - 1]; if (l && near(l[0].y, e.y)) l.push(e); else g.push([e]); }); return g.map(line); };
[
  ['yyy', 'xx', '17元', 'y', 'xx', '11元', 'y', 'x元y元', 'x'],
  ['yyy', 'xx', '2x＋3y＝17', 'y', 'xx', '2x＋y＝11', '果汁一樣多'],
  ['yy', '2x＋3y＝17', '−', '2x＋y＝11', 'yy', 'y＝3', '2y＝6'],
  ['yyy', 'xx', '2x＋3y＝17', '3', 'xx', '2x＋3＝11', '44', 'x＝4'],
  ['yy', 'x', 'x＋2y＝10', 'yyy', 'xx', '2x＋3y＝17', '多1瓶，消不掉', 'x'],
  ['yyyy', 'xx', '×2', '2x＋4y＝20', 'yyy', 'xx', '2x＋3y＝17', '果汁一樣多'],
  ['沒×2', 'yy', 'xx', '2x＋2y＝10', 'yyy', 'xx', '−', '2x＋3y＝17', 'y＝7x＝−2', '✗'],
  ['y', '×2', '2x＋4y＝20', '−', '2x＋3y＝17', 'y', 'y＝3'],
  ['33', '4', '4＋6＝10✓', '333', '44', '2×4＋3×3＝17✓', 'x＝4y＝3']
].forEach((w, i) => ok(str(lines(i + 1)) === str(w), `第 ${i + 1} 步圖上的字 ${str(lines(i + 1))}`));

// 練習
const [P, Q, R] = S.prac;
ok(has(P.q, 'x＋2y＝7', '3x＋2y＝13') && str(find(['x＋2y＝7', '3x＋2y＝13'])) === str([P.ans]) && !holds('x＋2y＝7', P.ans[1], P.ans[0]), '練習 1');
{ const sol = find(['2x＋y＝7', 'x＋3y＝11'])[0], good = Q.opts.map((o, i) => holds(o, ...sol) ? i : -1).filter(i => i >= 0); ok(str(good) === str([Q.ans]) && ['2x＋3y＝11', '2x＋6y＝11', '2x＋3y＝22'].every(w => Q.opts.includes(w) && Q.why.includes(w)), '練習 2 只有整條乘 2 的那條，解還是對的'); }
{ const sol = find(['3x＋2y＝18', '3x−y＝9'])[0], good = R.opts.map((o, i) => holds(o, ...sol) ? i : -1).filter(i => i >= 0); ok(sol && str(good) === str([R.ans]) && R.opts.every(o => R.why.includes(o)), '練習 3 ' + str(sol)); }
console.log(`anim-BC: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
