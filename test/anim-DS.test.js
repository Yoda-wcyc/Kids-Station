// anim-DS.test.js — 🎬 DS 抽兩次：每一種抽法列出來數；圖上從格子裡兩顆球的顏色和位置重新數（node 測試/anim-DS.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DS.js')), DR = require(path.join(__dirname, '..', 'math', 'anim', 'DR.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DS:', m); } };
const gcd = (a, b) => b ? gcd(b, a % b) : a, F = (n, d) => { const g = gcd(n, d); return n ? `[[${n / g}/${d / g}]]` : '0'; };
const pairs = (L, back) => L.flatMap((a, i) => L.filter((_, j) => back || i !== j).map(b => [a, b])), sets = L => L.flatMap((a, i) => L.slice(i + 1).map(b => [a, b])), P = (sp, f) => F(sp.filter(f).length, sp.length);
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), B = k.ball, R = x => x[0] === '紅', rr = o => R(o[0]) && R(o[1]), rw = o => R(o[0]) && !R(o[1]), mix = o => R(o[0]) !== R(o[1]);
const yes = pairs(B, 1), no = pairs(B, 0), once = sets(B);
ok(B.join() === '紅1,紅2,紅3,白1,白2' && B.filter(R).length === k.red, 'balls');
ok(yes.length === 25 && yes.filter(rr).length === 9 && P(yes, rr) === '[[9/25]]', 'with replacement 9/25');
ok(no.length === 20 && no.filter(rr).length === 6 && P(no, rr) === '[[3/10]]' && no.filter(rw).length === 6 && no.filter(mix).length === 12 && P(no, mix) === '[[3/5]]' && P(no, rw) !== P(no, mix), 'without replacement 3/10, 3/5');
ok(once.length === 10 && once.filter(rr).length === 3 && P(once, rr) === P(no, rr), 'two at once 3/10');
ok(k.grid.toString() === DR.key.grid.toString(), 'DR and DS use the same grid');

// 圖上的格子：每格兩顆小球（左＝第 1 顆、右＝第 2 顆），紅的填滿、白的空心
const tags = (s, n) => (s.match(new RegExp(`<${n} [^>]*>`, 'g')) || []).map(r => { const o = {}; r.replace(/ ([\w-]+)="([^"]*)"/g, (_, a, b) => { o[a] = /^-?[\d.]+$/.test(b) ? +b : b; }); return o; });
const cells = i => { const s = draw(i), d = tags(s, 'circle').filter(c => c.r === 11); return tags(s, 'rect').filter(r => r.width === 56 && r.height === 56 && !r['stroke-dasharray']).map(r => { const q = d.filter(c => c.cx > r.x && c.cx < r.x + 56 && c.cy > r.y && c.cy < r.y + 56).sort((a, b) => a.cx - b.cx); return { x: r.x, y: r.y, n: q.length, b: q.map(c => c.fill === C.no), lit: r.fill === C.priL }; }); };
const texts = s => [...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], z: +m[3], s: m[4], w: +(m[0].match(/textLength="([\d.]+)"/) || [0, 0])[1] })), mid = p => S.draw({ p }, A.h);   // mid(3.5)＝第 4 步演到一半
const heads = i => { const d = draw(i), at = (x, y, m) => ({ x, y, s: m }); return [...d.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="(?:28|46)"[^>]*\/>(?:<g[^>]*>)*<text [^>]*>([紅白]\d)</g)].map(m => at(+m[1], +m[2], m[3])); };   // 表頭的大球：球心和球上的字
const look = (i, n, lit, f) => { const c = cells(i), H = heads(i), top = H.filter(q => q.y < 70), left = H.filter(q => q.x < 70); ok(top.length === 5 && left.length === 5, `step ${i + 1}: headers`);
  const name = q => [top.find(z => z.x > q.x && z.x < q.x + 56).s, left.find(z => z.y > q.y && z.y < q.y + 56).s];
  ok(c.length === n && c.every(q => q.n === 2 && name(q).every((x, j) => R(x) === q.b[j])), `step ${i + 1}: ${n} cells, small balls match the headers: ${c.length}`);
  ok(c.filter(q => q.lit).length === lit && c.every(q => q.lit === !!(f && f(name(q)))), `step ${i + 1}: ${lit} lit: ${c.filter(q => q.lit).length}`); ok(n === 25 || c.every(q => name(q)[0] !== name(q)[1]), `step ${i + 1}: no ball twice`); };
look(2, 25, 0); look(3, 25, 9, rr); look(4, 20, 0); look(5, 20, 6, rr); look(6, 20, 6, rw); look(7, 20, 12, mix); look(8, 10, 3, rr);
ok(tags(draw(4), 'rect').filter(r => r['stroke-dasharray']).length === 5, 'step 5: 5 cells taken away');
// 表頭的號碼＝步驟 2 排開的那 5 顆
ok(heads(1).map(q => q.s).join() === B.join() && new Set(tags(draw(1), 'rect').filter(q => q.y === 204).map(q => q.width)).size === 1 && tags(draw(1), 'rect').filter(q => q.y === 204).length === 5, 'step 2: 5 numbered balls, 5 equal shares'); ok(heads(0).length === 0, 'step 1: no numbers yet');
{ const g = [...draw(0).matchAll(/<g transform="translate\(486 (130|320)\)[^>]*>(.*?)<\/g>/g)].map(m => tags(m[2], 'circle')); ok(g.length === 2 && g[0].length === 5 && g[1].length === 4 && g[0].filter(q => q.fill === C.noL).length === 3 && g[1].filter(q => q.fill === C.noL).length === 2, 'step 1: 5 balls if put back, 4 (2 red, 2 white) if not'); }
ok(!/20|3\/5/.test(texts(draw(4)).map(x => x.s).join(' ')), 'step 5 does not give away the 20');
// 第 5 步打叉：深色，下面墊一條更粗的底色，紅點變淡
{ const s = mid(4.5), l = tags(s, 'line').filter(q => q['stroke-width'] === 7 || q['stroke-width'] === 15); ok(l.length === 20 && l.filter(q => q.stroke === C.ink && q['stroke-width'] === 7).length === 10 && l.filter(q => q.stroke === C.paper).length === 10 && (s.match(/<g opacity="0.55">/g) || []).length === 5, 'step 5: 5 dark crosses with a pale edge'); }
// 第 9 步：同一時間只有一格在摺，順序是一排一排
{ const at = p => tags(mid(p), 'rect').filter(r => r.width === 56 && r.height === 56 && !r['stroke-dasharray']), home = new Set(at(8).map(r => r.x + ',' + r.y)), seq = []; let most = 0, last = 0; for (let p = 8.003; p < 8.75; p += 0.004) { const m = at(p).filter(r => !home.has(r.x + ',' + r.y)); most = Math.max(most, m.length); m.forEach(r => { const k = Math.round(r.x + r.y); if (seq[seq.length - 1] !== k || r.x > last + 10) seq.push(k); last = r.x; }); } ok(most === 1 && seq.map(k => (k - 132) / 60).join() === '1,2,3,4,3,4,5,5,6,7', `step 9: one at a time, row by row: ${most} / ${seq.map(k => (k - 132) / 60)}`); }
{ const w = p => texts(mid(p)).map(x => x.s); ok(w(8.5).includes('疊成 1 對') && !w(8.7).some(x => /10|3 對/.test(x)) && w(2.02).includes('放回去再抽') && !w(2.7).some(x => /25/.test(x)) && !w(5.3).includes('兩紅 6 格'), 'words half way'); }
// 每一步停下來時，圖上的字（照畫的順序）要一模一樣
[
  '第 1 顆 有放回去 沒放回去',
  '先幫每顆球編號 紅1 紅2 紅3 白1 白2 一樣 一樣 一樣 一樣 一樣 每一顆機會都一樣',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 有放回 第 1 顆 5 種 第 2 顆 5 種 5×5＝25 格 一樣容易',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 有放回 兩顆都紅 3×3＝9 格 機率 9 25',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 沒放回 同一顆 不能抽兩次 拿掉 5 格',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 沒放回 兩紅 6 格 6 20 ＝ 3 10 還寫 9 25 ✗',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 沒放回 先紅後白 6 格 只寫 6 20 ✗ 漏掉一半',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 ← 第 1 顆 ↑ 第 2 顆 沒放回 先紅後白 6 格 先白後紅 6 格 6＋6＝12 格 12 20 ＝ 3 5',
  '紅1 紅2 紅3 白1 白2 紅1 紅2 紅3 白1 白2 一次抽兩顆 一共 10 對 兩紅 3 對 還是 3 10'
].forEach((w, i) => { const g = texts(draw(i)).map(x => x.s.trim()).join(' '); ok(g === w, `step ${i + 1} words: ${g}`); });

ok(t[2].includes('5×5＝25') && t[3].includes('3×3＝9') && t[3].includes(P(yes, rr)) && t[4].includes('那 5 格') && t[5].includes('20 格') && t[5].includes(`[[6/20]]＝${P(no, rr)}`) && t[6].includes('6 格') && t[7].includes(`[[12/20]]＝${P(no, mix)}`) && t[8].includes('10 對') && t[8].includes('3 對') && t[8].includes(P(once, rr)), 'step text');

// 練習
const [a, b, c] = S.prac, full = q => q.opts.every(o => q.why.includes(o)) && new Set(q.opts).size === 3;
{ const L = ['紅1', '紅2', '白1', '白2'], y = pairs(L, 1), n = pairs(L, 0); ok(a.opts[a.ans] === P(n, rr) && a.opts[a.ans] === '[[1/6]]' && a.opts.includes(P(y, rr)) && a.opts.includes(F(n.filter(rr).length, y.length)) && full(a), 'prac 1'); }
{ const L = [1, 2, 3, 4, 5, 6], y = pairs(L, 1), n = pairs(L, 0), f = o => o[0] + o[1] === b.calc.s; ok(b.opts[b.ans] === P(n, f) && b.opts[b.ans] === '[[1/5]]' && L.length === b.calc.n && ![b.calc.n, b.calc.s].some(x => b.opts[b.ans] === `[[1/${x}]]`) && b.opts.includes(P(y, f)) && b.opts.includes(F(sets(L).filter(f).length, n.length)) && full(b), 'prac 2'); }
{ const L = [1, 2, 3, 4], y = pairs(L, 1), n = pairs(L, 0), f = o => o[0] === o[1]; ok(c.opts[c.ans] === P(y, f) && c.opts[c.ans] === '[[1/4]]' && c.opts.includes(P(n, f)) && c.opts.includes(P(y, o => f(o) && o[0] === 1)) && full(c), 'prac 3'); }
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers are in different places');
console.log(`anim-DS: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
